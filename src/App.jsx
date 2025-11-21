import React, { useState, useEffect, useRef } from 'react';
import { User, Building2, Car, Trees, AlertTriangle, Gift, MapPin, Trophy, DollarSign, Users } from 'lucide-react';

// --- 遊戲資料設定 ---

const BOARD_SIZE = 20; // 總格子數 (5x5 環狀)
const INITIAL_MONEY = 20000; // 初始資金 HK$20,000

// 格子類型: 'start', 'property', 'chance', 'jail', 'parking', 'gotojail'
const BOARD_DATA = [
  { id: 0, name: '起點', type: 'start', price: 0, rent: 0, icon: <MapPin /> },
  { id: 1, name: '旺角', type: 'property', price: 1500, rent: 300, color: 'bg-orange-100' },
  { id: 2, name: '廟街夜市', type: 'property', price: 1800, rent: 400, color: 'bg-orange-100' },
  { id: 3, name: '機會', type: 'chance', price: 0, rent: 0, icon: <Gift /> },
  { id: 4, name: '蘭桂坊', type: 'property', price: 2200, rent: 500, color: 'bg-orange-200' },
  { id: 5, name: '監獄', type: 'jail', price: 0, rent: 0, icon: <AlertTriangle /> }, // 暫停一回合的地方
  { id: 6, name: '銅鑼灣', type: 'property', price: 3000, rent: 700, color: 'bg-pink-100' },
  { id: 7, name: '中環', type: 'property', price: 2800, rent: 600, color: 'bg-pink-100' },
  { id: 8, name: '命運', type: 'chance', price: 0, rent: 0, icon: <Gift /> },
  { id: 9, name: '香港站', type: 'property', price: 3500, rent: 800, color: 'bg-pink-200' },
  { id: 10, name: '維多利亞公園', type: 'parking', price: 0, rent: 0, icon: <Trees /> }, // 休息站
  { id: 11, name: '半島酒店', type: 'property', price: 4000, rent: 900, color: 'bg-red-100' },
  { id: 12, name: '尖沙咀', type: 'property', price: 3800, rent: 850, color: 'bg-red-100' },
  { id: 13, name: '機會', type: 'chance', price: 0, rent: 0, icon: <Gift /> },
  { id: 14, name: '香港故宮', type: 'property', price: 4500, rent: 1000, color: 'bg-red-200' },
  { id: 15, name: '紅隧塞車', type: 'gotojail', price: 0, rent: 0, icon: <Car /> }, // 傳送到監獄
  { id: 16, name: '海港城', type: 'property', price: 5000, rent: 1100, color: 'bg-blue-100' },
  { id: 17, name: '香港文化中心', type: 'property', price: 5200, rent: 1200, color: 'bg-blue-100' },
  { id: 18, name: '命運', type: 'chance', price: 0, rent: 0, icon: <Gift /> },
  { id: 19, name: '國際金融中心', type: 'property', price: 8000, rent: 2000, color: 'bg-blue-200' },
];

const CHANCE_CARDS = [
  { text: "六合彩中獎！", money: 2000 },
  { text: "地鐵搭過站，浪費了時間。", money: 0, effect: 'pause' },
  { text: "請大家飲茶。", money: -500, type: 'all' }, // 扣每人
  { text: "路上撿到錢！", money: 1000 },
  { text: "繳納差餉。", money: -1500 },
  { text: "股票大漲！", money: 3000 },
];

// 角色定義
const CHARACTERS = [
  { id: 0, name: '阿土仔', color: 'bg-red-500', hex: '#ef4444', emoji: '👨‍🌾' },
  { id: 1, name: '大老千', color: 'bg-blue-500', hex: '#3b82f6', emoji: '🎩' },
  { id: 2, name: '孫小美', color: 'bg-pink-500', hex: '#ec4899', emoji: '👧' },
  { id: 3, name: '錢夫人', color: 'bg-purple-500', hex: '#a855f7', emoji: '👩' },
  { id: 4, name: '黛安娜', color: 'bg-yellow-500', hex: '#eab308', emoji: '👸' },
  { id: 5, name: '小乖乖', color: 'bg-green-500', hex: '#22c55e', emoji: '🐰' },
  { id: 6, name: '金太郎', color: 'bg-orange-500', hex: '#f97316', emoji: '🐻' },
  { id: 7, name: '約翰喬', color: 'bg-indigo-500', hex: '#6366f1', emoji: '👨' },
];

// --- 元件 ---

const PlayerToken = ({ player, isMoving = false }) => {
  const character = CHARACTERS.find(c => c.name === player.characterName) || CHARACTERS[0];
  return (
    <div 
      className={`w-6 h-6 rounded-full border-2 border-white shadow-md ${character.color} flex items-center justify-center text-xs transition-all duration-500 ${
        isMoving ? 'animate-bounce scale-110' : ''
      }`}
      title={player.name}
    >
      <span className="text-white font-bold">{character.emoji}</span>
    </div>
  );
};

const BoardCell = ({ cellData, players, currentTurn, movingPlayerId = null }) => {
  // 找出在這個格子上的玩家
  const playersHere = players.filter(p => p.position === cellData.id && !p.isBankrupt);
  
  // 找出誰擁有這塊地
  const owner = players.find(p => p.properties.includes(cellData.id));

  let cellClass = "relative border flex flex-col items-center justify-between p-1 text-xs text-center select-none transition-all duration-300 ";
  
  // 格子樣式配置
  if (cellData.type === 'property') {
    cellClass += cellData.color + " border-gray-300";
  } else if (cellData.type === 'start') {
    cellClass += "bg-green-100 border-green-400";
  } else if (cellData.type === 'jail' || cellData.type === 'gotojail') {
    cellClass += "bg-gray-200 border-gray-400";
  } else if (cellData.type === 'chance') {
    cellClass += "bg-purple-100 border-purple-300";
  } else {
    cellClass += "bg-yellow-50 border-yellow-200";
  }

  // 若有人購買，顯示持有者顏色邊框
  const borderStyle = owner ? { borderColor: owner.hex, borderWidth: '3px' } : {};

  return (
    <div className={`${cellClass} w-full h-full rounded shadow-sm`} style={borderStyle}>
      {/* 頂部標籤 (價格或擁有者) */}
      <div className="w-full font-bold truncate mt-1 text-gray-700">
        {cellData.name}
      </div>

      {/* 中央內容 */}
      <div className="flex-1 flex flex-col items-center justify-center gap-1">
        {cellData.type === 'property' ? (
          owner ? (
            <div className="text-[10px] font-bold px-1 rounded bg-white/50">
              {owner.name} 的地
            </div>
          ) : (
            <div className="text-[10px] text-gray-500">${cellData.price}</div>
          )
        ) : (
          <div className="text-gray-600 scale-125">{cellData.icon}</div>
        )}
      </div>

      {/* 玩家棋子區域 */}
      <div className="flex flex-wrap justify-center gap-1 mb-1 w-full h-6">
        {playersHere.map(player => (
          <PlayerToken 
            key={player.id} 
            player={player} 
            isMoving={movingPlayerId === player.id}
          />
        ))}
      </div>
    </div>
  );
};

export default function HongKongMonopoly() {
  // --- 遊戲狀態 ---
  const [setupMode, setSetupMode] = useState(true);
  const [playerCount, setPlayerCount] = useState(2);
  const [selectedCharacters, setSelectedCharacters] = useState([]); // 每個玩家選擇的角色
  const [players, setPlayers] = useState([]);
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [diceValue, setDiceValue] = useState(null);
  const [isRolling, setIsRolling] = useState(false);
  const [gameState, setGameState] = useState('IDLE'); // IDLE, MOVED, ACTION_REQUIRED, END_TURN
  const [logs, setLogs] = useState(["歡迎來到香港大富翁！請擲骰子開始遊戲。"]);
  const [winner, setWinner] = useState(null);
  const [movingPlayerId, setMovingPlayerId] = useState(null); // 正在移動的玩家ID
  const [animatingPath, setAnimatingPath] = useState([]); // 動畫路徑
  const logsEndRef = useRef(null);

  // 滾動日誌
  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  // --- 遊戲邏輯 ---

  const handleCharacterSelect = (playerIndex, characterId) => {
    const newSelections = [...selectedCharacters];
    newSelections[playerIndex] = characterId;
    setSelectedCharacters(newSelections);
  };

  const startGame = () => {
    // 確保所有玩家都選擇了角色
    if (selectedCharacters.length !== playerCount || selectedCharacters.some(c => c === undefined)) {
      alert('請為所有玩家選擇角色！');
      return;
    }

    const newPlayers = Array.from({ length: playerCount }).map((_, i) => {
      const character = CHARACTERS[selectedCharacters[i]];
      return {
        id: i,
        name: character.name,
        characterName: character.name,
        color: character.color,
        hex: character.hex,
        money: INITIAL_MONEY,
        position: 0,
        properties: [],
        isBankrupt: false,
        isInJail: false,
        jailTurns: 0,
      };
    });
    setPlayers(newPlayers);
    setSetupMode(false);
    addLog(`遊戲開始！由 ${newPlayers[0].name} 先攻。`);
  };

  const addLog = (msg) => {
    setLogs(prev => [...prev, msg]);
  };

  const rollDice = () => {
    if (isRolling || gameState !== 'IDLE') return;
    
    setIsRolling(true);
    let rolls = 0;
    const interval = setInterval(() => {
      setDiceValue(Math.floor(Math.random() * 6) + 1);
      rolls++;
      if (rolls > 10) {
        clearInterval(interval);
        const finalDice = Math.floor(Math.random() * 6) + 1;
        setDiceValue(finalDice);
        setIsRolling(false);
        handleMove(finalDice);
      }
    }, 100);
  };

  const handleMove = (steps) => {
    const player = players[currentPlayerIndex];
    
    // 檢查坐牢
    if (player.isInJail) {
      addLog(`${player.name} 在監獄反省中...`);
      const newPlayers = [...players];
      newPlayers[currentPlayerIndex].jailTurns -= 1;
      if (newPlayers[currentPlayerIndex].jailTurns <= 0) {
        newPlayers[currentPlayerIndex].isInJail = false;
        addLog(`${player.name} 刑期結束，下回合可以移動了。`);
      }
      setPlayers(newPlayers);
      setGameState('END_TURN');
      return;
    }

    let currentPos = player.position;
    let nextPos = (currentPos + steps) % BOARD_SIZE;
    
    // 計算移動路徑（用於動畫）
    const path = [];
    for (let i = 1; i <= steps; i++) {
      path.push((currentPos + i) % BOARD_SIZE);
    }
    
    // 經過起點獎勵
    if (nextPos < currentPos) {
      addLog(`${player.name} 經過起點，領取 HK$2000！`);
      updatePlayerMoney(player.id, 2000);
    }

    // 動畫移動
    setMovingPlayerId(player.id);
    setAnimatingPath(path);
    
    // 逐步移動動畫
    let stepIndex = 0;
    const moveStep = () => {
      if (stepIndex < path.length) {
        updatePlayerPosition(player.id, path[stepIndex]);
        stepIndex++;
        setTimeout(moveStep, 200); // 每200ms移動一步
      } else {
        // 動畫完成
        setMovingPlayerId(null);
        setAnimatingPath([]);
        setTimeout(() => handleCellEvent(nextPos), 300);
      }
    };
    moveStep();
  };

  const handleCellEvent = (pos) => {
    const cell = BOARD_DATA[pos];
    const player = players[currentPlayerIndex];

    addLog(`${player.name} 來到了 ${cell.name}。`);

    if (cell.type === 'gotojail') {
      addLog(`${player.name} 塞車嚴重，直接被送進監獄！`);
      updatePlayerPosition(player.id, 5); // 5 is jail
      const newPlayers = [...players];
      newPlayers[currentPlayerIndex].isInJail = true;
      newPlayers[currentPlayerIndex].jailTurns = 1; // 停一回
      setPlayers(newPlayers);
      setGameState('END_TURN');
    } 
    else if (cell.type === 'chance') {
      const card = CHANCE_CARDS[Math.floor(Math.random() * CHANCE_CARDS.length)];
      addLog(`【機會/命運】${card.text}`);
      if (card.effect === 'pause') {
        // 簡單處理：扣一點錢代替暫停，保持流暢，或者這裡不實作複雜暫停
        updatePlayerMoney(player.id, -500); 
      } else {
        updatePlayerMoney(player.id, card.money);
      }
      setGameState('END_TURN');
    }
    else if (cell.type === 'property') {
      // 檢查地主
      const owner = players.find(p => p.properties.includes(pos));
      if (owner) {
        if (owner.id === player.id) {
          addLog("這是你自己的地產，沒事發生。");
          setGameState('END_TURN');
        } else {
          // 支付租金
          addLog(`這塊地屬於 ${owner.name}，需支付過路費 HK$${cell.rent}。`);
          transferMoney(player.id, owner.id, cell.rent);
          setGameState('END_TURN');
        }
      } else {
        // 空地
        if (player.money >= cell.price) {
          setGameState('ACTION_REQUIRED'); // 等待玩家決定是否購買
        } else {
          addLog("你的現金不足以購買此地產。");
          setGameState('END_TURN');
        }
      }
    } else {
      // Start, Jail (Visiting), Parking
      setGameState('END_TURN');
    }
  };

  const buyProperty = () => {
    const player = players[currentPlayerIndex];
    const cell = BOARD_DATA[player.position];
    
    if (player.money >= cell.price) {
      updatePlayerMoney(player.id, -cell.price);
      const newPlayers = [...players];
      newPlayers[currentPlayerIndex].properties.push(player.position);
      setPlayers(newPlayers);
      addLog(`${player.name} 花費 HK$${cell.price} 買下了 ${cell.name}！`);
      setGameState('END_TURN');
    }
  };

  const skipBuy = () => {
    addLog(`${players[currentPlayerIndex].name} 決定不購買 ${BOARD_DATA[players[currentPlayerIndex].position].name}。`);
    setGameState('END_TURN');
  };

  const updatePlayerPosition = (id, pos) => {
    setPlayers(prev => prev.map(p => p.id === id ? { ...p, position: pos } : p));
  };

  const updatePlayerMoney = (id, amount) => {
    setPlayers(prev => {
      const newPlayers = prev.map(p => {
        if (p.id === id) return p;
        return { ...p, money: p.money + amount };
      });
      checkBankruptcy(newPlayers);
      return newPlayers;
    });
  };

  const transferMoney = (fromId, toId, amount) => {
    setPlayers(prev => {
      const newPlayers = [...prev];
      const payer = newPlayers.find(p => p.id === fromId);
      const receiver = newPlayers.find(p => p.id === toId);
      
      payer.money -= amount;
      receiver.money += amount;
      
      checkBankruptcy(newPlayers);
      return newPlayers;
    });
  };

  const checkBankruptcy = (currentPlayers) => {
    currentPlayers.forEach(p => {
      if (p.money < 0 && !p.isBankrupt) {
        p.isBankrupt = true;
        p.money = 0;
        p.properties = []; // 破產地產充公 (簡化規則：回歸市場)
        addLog(`${p.name} 破產了！退出遊戲。`);
      }
    });

    const activePlayers = currentPlayers.filter(p => !p.isBankrupt);
    if (activePlayers.length === 1) {
      setWinner(activePlayers[0]);
    }
  };

  const nextTurn = () => {
    let nextIndex = (currentPlayerIndex + 1) % players.length;
    // 跳過破產玩家
    while (players[nextIndex].isBankrupt) {
      nextIndex = (nextIndex + 1) % players.length;
    }
    setCurrentPlayerIndex(nextIndex);
    setDiceValue(null);
    setGameState('IDLE');
    addLog(`--- 輪到 ${players[nextIndex].name} ---`);
  };

  // --- 渲染輔助 ---

  // 為了渲染板子，我們將 BOARD_DATA 映射到 6x6 的網格周圍
  // 索引順序: 0(bottom-right corner is NOT standard, let's map logically)
  // 0->Start (Bottom Right of grid visual? No, usually Bottom Right is Go)
  // 讓我們用一個簡單的映射：
  // 下排 (右->左): 0, 1, 2, 3, 4, 5 (Start at 0) - Wait, loop is 20.
  // 5x5 Grid means: 
  // Row 1 (Top): 10, 11, 12, 13, 14, 15 (6 items)
  // Row 6 (Btm): 5, 4, 3, 2, 1, 0 (6 items)
  // Col Left: 6, 7, 8, 9 (4 items between top/btm)
  // Col Right: 16, 17, 18, 19 (4 items)
  // Total: 6+6+4+4 = 20 items. Perfect.
  
  // Grid positions:
  // 0: row 6, col 6 (Bottom Right)
  // 1: row 6, col 5
  // ...
  // 5: row 6, col 1 (Bottom Left)
  // 6: row 5, col 1
  // ...
  // 9: row 2, col 1
  // 10: row 1, col 1 (Top Left)
  // 11: row 1, col 2
  // ...
  // 15: row 1, col 6 (Top Right)
  // 16: row 2, col 6
  // ...
  // 19: row 5, col 6

  const getGridStyle = (index) => {
    if (index >= 0 && index <= 5) return { gridRow: 6, gridColumn: 6 - index };
    if (index >= 6 && index <= 9) return { gridRow: 6 - (index - 5), gridColumn: 1 };
    if (index >= 10 && index <= 15) return { gridRow: 1, gridColumn: index - 9 };
    if (index >= 16 && index <= 19) return { gridRow: index - 14, gridColumn: 6 };
    return {};
  };

  // --- 主畫面 ---

  if (setupMode) {
    return (
      <div className="min-h-screen bg-blue-50 flex flex-col items-center justify-center p-4 font-sans overflow-y-auto">
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-4xl w-full">
          <h1 className="text-4xl font-bold text-blue-600 mb-6 flex items-center justify-center gap-2">
            <Building2 size={40}/> 香港大富翁
          </h1>
          
          {/* 選擇玩家人數 */}
          <div className="mb-6">
            <label className="block text-gray-700 mb-3 text-lg font-semibold">選擇玩家人數</label>
            <div className="flex justify-center gap-4">
              {[2, 3, 4].map(num => (
                <button
                  key={num}
                  onClick={() => {
                    setPlayerCount(num);
                    // 重置角色選擇
                    setSelectedCharacters(Array(num).fill(undefined));
                  }}
                  className={`w-12 h-12 rounded-full text-xl font-bold transition-all ${
                    playerCount === num ? 'bg-blue-600 text-white scale-110' : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
          </div>

          {/* 角色選擇 */}
          <div className="mb-6">
            <label className="block text-gray-700 mb-3 text-lg font-semibold">為每位玩家選擇角色</label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {Array.from({ length: playerCount }).map((_, playerIndex) => (
                <div key={playerIndex} className="border-2 border-gray-200 rounded-lg p-4">
                  <div className="text-sm font-bold text-gray-600 mb-3">玩家 {playerIndex + 1}</div>
                  <div className="grid grid-cols-2 gap-2">
                    {CHARACTERS.map(character => {
                      const isSelected = selectedCharacters[playerIndex] === character.id;
                      const isUsed = selectedCharacters.some((cid, idx) => idx !== playerIndex && cid === character.id);
                      return (
                        <button
                          key={character.id}
                          onClick={() => handleCharacterSelect(playerIndex, character.id)}
                          disabled={isUsed}
                          className={`p-2 rounded-lg border-2 transition-all text-xs ${
                            isSelected 
                              ? 'border-blue-500 bg-blue-50 scale-105' 
                              : isUsed
                              ? 'border-gray-200 bg-gray-100 opacity-50 cursor-not-allowed'
                              : 'border-gray-200 hover:border-blue-300 hover:bg-blue-50'
                          }`}
                        >
                          <div className="text-lg mb-1">{character.emoji}</div>
                          <div className="font-semibold">{character.name}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={startGame}
            disabled={selectedCharacters.length !== playerCount || selectedCharacters.some(c => c === undefined)}
            className="w-full py-3 bg-green-500 hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-xl text-xl font-bold shadow-lg transition-all transform hover:scale-105 disabled:hover:scale-100"
          >
            開始遊戲
          </button>
        </div>
      </div>
    );
  }

  if (winner) {
    return (
      <div className="min-h-screen bg-yellow-50 flex flex-col items-center justify-center p-4">
        <div className="bg-white p-10 rounded-3xl shadow-2xl text-center animate-bounce">
          <Trophy size={80} className="text-yellow-500 mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-gray-800 mb-2">遊戲結束！</h1>
          <p className="text-2xl text-gray-600">獲勝者是</p>
          <p className={`text-5xl font-bold mt-4 ${winner.color.replace('bg-', 'text-')}`}>{winner.name}</p>
          <button onClick={() => window.location.reload()} className="mt-8 px-6 py-2 bg-blue-500 text-white rounded-full hover:bg-blue-600">再玩一次</button>
        </div>
      </div>
    );
  }

  const currentPlayer = players[currentPlayerIndex];

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-2 md:p-4 overflow-hidden">
      <div className="relative w-full max-w-4xl aspect-square md:aspect-video lg:aspect-square flex flex-col md:block">
        
        {/* 主遊戲盤容器 - Mobile: Flex/Grid mixture, Desktop: CSS Grid */}
        <div className="grid grid-cols-6 grid-rows-6 gap-1 md:gap-2 w-full h-[95vw] md:h-[650px] md:w-[650px] mx-auto bg-white p-2 shadow-2xl rounded-xl border-4 border-blue-900 select-none">
          
          {/* 渲染地圖格子 */}
          {BOARD_DATA.map((cell) => (
            <div key={cell.id} style={getGridStyle(cell.id)} className="w-full h-full">
              <BoardCell 
                cellData={cell} 
                players={players} 
                currentTurn={currentPlayerIndex}
                movingPlayerId={movingPlayerId}
              />
            </div>
          ))}

          {/* 中央控制台 (佔據中間 4x4) */}
          <div className="row-start-2 row-span-4 col-start-2 col-span-4 bg-blue-50 rounded-lg p-4 flex flex-col overflow-hidden relative">
            
            {/* 頂部：玩家狀態條 */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4">
              {players.map(p => (
                <div key={p.id} className={`p-2 rounded-lg border-2 ${p.id === currentPlayerIndex ? 'border-yellow-400 shadow-md bg-white' : 'border-transparent bg-gray-100'} ${p.isBankrupt ? 'opacity-50 grayscale' : ''}`}>
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${p.color}`}></div>
                    <span className="font-bold text-sm truncate">{p.name}</span>
                  </div>
                  <div className="text-green-700 font-mono text-sm flex items-center">
                    <DollarSign size={12}/> {p.money}
                  </div>
                </div>
              ))}
            </div>

            {/* 中間：遊戲訊息與骰子 */}
            <div className="flex-1 flex flex-col items-center justify-center mb-4">
              <div className="text-xl font-bold text-gray-700 mb-2">
                現在是 <span className={`${currentPlayer.color.replace('bg-', 'text-')}`}>{currentPlayer.name}</span> 的回合
              </div>
              
              {/* 骰子顯示 */}
              <div className={`w-20 h-20 bg-white border-4 border-gray-800 rounded-xl flex items-center justify-center text-5xl font-bold shadow-inner mb-4 transition-transform ${isRolling ? 'animate-spin' : ''}`}>
                {diceValue || "?"}
              </div>

              {/* 操作按鈕區 */}
              <div className="flex gap-3 z-10">
                {gameState === 'IDLE' && (
                  <button 
                    onClick={rollDice}
                    disabled={isRolling}
                    className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-bold shadow-lg transform active:scale-95 disabled:opacity-50"
                  >
                    {isRolling ? '...' : '擲骰子'}
                  </button>
                )}

                {gameState === 'ACTION_REQUIRED' && (
                  <>
                    <button 
                      onClick={buyProperty}
                      className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-bold shadow"
                    >
                      購買 (-${BOARD_DATA[currentPlayer.position].price})
                    </button>
                    <button 
                      onClick={skipBuy}
                      className="px-4 py-2 bg-gray-400 hover:bg-gray-500 text-white rounded-lg font-bold shadow"
                    >
                      放棄
                    </button>
                  </>
                )}

                {gameState === 'END_TURN' && (
                  <button 
                    onClick={nextTurn}
                    className="px-6 py-2 bg-yellow-500 hover:bg-yellow-600 text-white rounded-full font-bold shadow-lg animate-pulse"
                  >
                    下一位
                  </button>
                )}
              </div>
            </div>

            {/* 底部：遊戲日誌 */}
            <div className="h-32 bg-white rounded border border-gray-200 p-2 overflow-y-auto text-sm text-gray-600 shadow-inner font-mono leading-relaxed">
              {logs.map((log, i) => (
                <div key={i} className="mb-1 border-b border-gray-50 last:border-0 pb-1">
                  {log}
                </div>
              ))}
              <div ref={logsEndRef} />
            </div>

            {/* 背景裝飾 (香港意象) */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-5 pointer-events-none">
              <Building2 size={200} />
            </div>

          </div>
        </div>
        
        {/* 手機版提示 */}
        <div className="md:hidden text-center mt-4 text-gray-500 text-xs">
          建議使用橫向模式或平板遊玩以獲得最佳體驗
        </div>

      </div>
    </div>
  );
}
