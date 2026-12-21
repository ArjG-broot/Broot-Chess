import { Chess, Square, SQUARES } from "chess.js";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useChessContext, useUserContext } from "../../hooks/contextHook";
import { boardTheme } from "../../assets/boardtheme";
import { useGetBestMove } from "../../hooks/getBestMove";

type Board = ({ color: string; type: string } | null)[][];
// Maps the square a piece arrived on to the square it left
type LastMove = Partial<Record<Square, Square>>;
type Promotion = "q" | "r" | "b" | "n";

// Joins only the class names whose condition is true
const cx = (...classes: unknown[]) => classes.filter(Boolean).join(" ");

// Compares two positions. This works for your moves, bot moves and multiplayer.
function findMove(before: Board, after: Board): LastMove {
  const old = before.flat();
  const now = after.flat();
  const id = (p: Board[number][number]) => (p ? p.color + p.type : "");
  const changed = SQUARES.map((_, i) => i).filter((i) => id(old[i]) !== id(now[i]));
  const arrived = changed.filter((i) => now[i]);
  const left = changed.filter((i) => !now[i]);
  const result: LastMove = {};
  // More than two arrivals means a reset or a new game, not a move
  if (arrived.length > 2) return result;

  for (const to of arrived) {
    const from =
      left.find((i) => id(old[i]) === id(now[to])) ??
      left.find((i) => id(old[i]) === now[to]!.color + "p"); // promotion
    if (from !== undefined) result[SQUARES[to]] = SQUARES[from];
  }
  return result;
}

export const ChessBoard = ({ showSquare }: { showSquare: boolean }) => {
  const MOVE = "move";
  const { socket, isPlayingBot,user } = useUserContext();
  const { getBestMove } = useGetBestMove();
  const {
    board,
    chess,
    color,
    roomId,
    boardAppearnce,
    setBoard,
    GameStarted,
    MultiplayerGameStarted,
    showHint,
    setShowHint,
    setGameEnded,
    setGameStarted,
    setPlayerWon,
    setGameStatus,
  } = useChessContext();

  type BestMove = {
    from: string;
    to: string;
    p: string;
  };
  const rows = color === "w" ? board : [...board].reverse();
  const [validmoves, setValidmoves] = useState<Square[]>([]);
  const [from, setFrom] = useState<null | Square>(null);
  const [bestMove, setBestMove] = useState<BestMove | null>();
  const [pendingPromotion, setPendingPromotion] = useState<{
    from: Square;
    to: Square;
  } | null>(null);

  const reduceMotion = useReducedMotion();
  // A dragged piece is already at its target, so it shouldn't slide again
  const [dropped, setDropped] = useState<Square | null>(null);
  const [snapshot, setSnapshot] = useState({ board, lastMove: {} as LastMove });
  if (snapshot.board !== board) {
    setSnapshot({ board, lastMove: findMove(snapshot.board, board) });
  }
  const { lastMove } = snapshot;

  useEffect(() => {
    console.log("Last move:", lastMove);
  }, [lastMove]);

  useEffect(() => {
    const fetchAndPlayBotMove = async () => {
      if (!chess || !GameStarted) return;

      const fen = chess.fen();
      const move = (await getBestMove(fen)) as BestMove;

      if (!move) return;
      console.log("Best move :", move);

      setBestMove(move);
      if (chess.turn() !== color && isPlayingBot && !MultiplayerGameStarted) {
        if (isPromoting(chess, move.from as Square, move.to as Square)) {
          const promotion: Promotion =
            move.p === "r" || move.p === "b" || move.p === "n" ? move.p : "q";
          chess.move({ from: move.from, to: move.to, promotion });
        } else {
          chess.move({ from: move.from, to: move.to });
        }

        setBoard(chess.board());
        if (chess.isCheckmate()) {
          setGameStatus("Checkmate");
          setPlayerWon("Opponent");
          gameEnded()
        } else if (chess.isDraw()) {
          setPlayerWon("Draw");
          setGameStatus("Draw");
          gameEnded()
        }
      }
    };

    fetchAndPlayBotMove();
  }, [board, isPlayingBot]);

  function gameEnded() {
    setGameStarted(false);
    setGameEnded(true);
    chess.reset();
  }

  function setMove(clickedSquare: Square) {
    const rawMoves = chess.moves({
      square: clickedSquare,
      verbose: true,
    }) as { to: Square }[];

    const validMoves: Square[] = rawMoves.map((move) => move.to as Square);
    setValidmoves(validMoves);
  }

  function isPromoting(chess: Chess, from: Square, to: Square) {
    const piece = chess.get(from);

    if (!piece || piece.type !== "p") return false;

    // White pawn reaching 8th rank or black pawn reaching 1st
    return (
      (piece.color === "w" && to.endsWith("8")) ||
      (piece.color === "b" && to.endsWith("1"))
    );
  }

  async function sendMove(from: Square, to: Square, promotion?: Promotion) {
    const promoting = isPromoting(chess, from, to);
    if (promoting && !promotion) return;

    try {
      chess.move({ from, to, ...(promotion ? { promotion } : {}) });
    } catch (error) {
      console.log("Error", error);
      return;
    }

    setBoard(chess.board());
    setShowHint(false);
    //Bot Logic
    if (isPlayingBot) {
      if (chess.isCheckmate()) {
        setGameStatus("Checkmate");
        setPlayerWon(user?.name)
        gameEnded()
      } else if (chess.isDraw()) {
        setGameStatus("Draw");
        setPlayerWon("Draw")
        gameEnded()
      }
    }

    // Multiplayer Logic
    else {
      if (socket && socket.readyState === WebSocket.OPEN) {
        socket.send(
          JSON.stringify({
            type: MOVE,
            payload: {
              gameId: roomId,
              move: { from, to, ...(promotion ? { promotion } : {}) },
            },
          })
        );
      } else {
        console.warn("WebSocket is not open.");
      }
    }
  }

  function handleSquareClick(clickedSquare: Square) {
    setDropped(null);
    setMove(clickedSquare); // highlight

    if (!from) {
      setFrom(clickedSquare);
    } else {
      if (isPromoting(chess, from, clickedSquare)) {
        setPendingPromotion({ from, to: clickedSquare });
        setValidmoves([]);
      } else {
        void sendMove(from, clickedSquare);
      }
      setFrom(null);
    }
  }

  function handleDragStart(draggedFrom: Square) {
    setFrom(draggedFrom);
    setMove(draggedFrom);
  }

  function allowDrop(e: React.DragEvent) {
    e.preventDefault();
  }

  function handleDrop(draggedTo: Square) {
    if (from) {
      if (isPromoting(chess, from, draggedTo)) {
        setPendingPromotion({ from, to: draggedTo });
      } else {
        setDropped(draggedTo);
        void sendMove(from, draggedTo);
      }
      setFrom(null);
    }
  }

  function choosePromotion(promotion: Promotion) {
    if (!pendingPromotion) return;

    const { from, to } = pendingPromotion;
    setPendingPromotion(null);
    setDropped(to);
    void sendMove(from, to, promotion);
  }

  const theme = boardTheme.find((t) => t.theme === boardAppearnce);
  const inCheck = chess.inCheck();

  // How far (in squares) a piece has to travel, as seen on screen
  function slideFrom(to: Square) {
    const origin = lastMove[to];
    if (!origin || to === dropped || reduceMotion) return null;
    const flip = color === "w" ? 1 : -1;
    const files = origin.charCodeAt(0) - to.charCodeAt(0);
    const ranks = Number(to[1]) - Number(origin[1]);
    return { x: `${files * flip * 100}%`, y: `${ranks * flip * 100}%` };
  }

  return (
    <div className="relative flex flex-col place-content-center w-[98%] h-fit aspect-square shadow-[5px_5px_15px_black] rounded-md overflow-hidden">
      {rows.map((row, i) => {
        const cols = color === "w" ? row : [...row].reverse();

        return (
          <div key={i} className="flex">
            {cols.map((square, j) => {
              const squareIndex = color === "w" ? i * 8 + j : 63 - (i * 8 + j);
              const squareId = SQUARES[squareIndex];
              const tile = (i + j) % 2 === 0 ? theme?.lightTile : theme?.darkTile;
              const coordinateColor = tile?.coordinate ?? "text-zinc-800";

              const isSelected = from === squareId;
              const isTarget = from !== null && validmoves.includes(squareId);
              const isLastMoveFrom = Object.values(lastMove).includes(squareId);
              const isLastMoveTo = Boolean(lastMove[squareId]);
              const isCheck =
                inCheck && square?.type === "k" && square.color === chess.turn();
              const isHint =
                showHint &&
                (bestMove?.from === squareId || bestMove?.to === squareId);
              const isPromotionSource = pendingPromotion?.from === squareId;
              const promotionMenuPosition =
                j <= 3 ? "left-full" : "right-full";
              const slide = slideFrom(squareId);

              // One flat colour per square. The first match wins.
              const highlight = isCheck
                ? "bg-red-500/80"
                : isSelected
                  ? "bg-lime-400/50"
                  : isHint
                    ? "shadow-[inset_0_0_20px_rgb(250,204,21)]"
                    : isTarget && square
                      ? "bg-orange-500/50"
                      : isLastMoveFrom
                        ? "bg-lime-400/30"
                        : isLastMoveTo
                        ? "shadow-[inset_0_0_20px_rgb(132,204,22)]"
                        : "";

              return (
                <div
                  key={squareId}
                  id={squareId}
                  onDrop={() => handleDrop(squareId)}
                  onDragOver={allowDrop}
                  onClick={() => handleSquareClick(squareId)}
                  className={cx(
                    "relative flex-1 aspect-square hover:cursor-pointer",
                    tile?.square,
                    tile?.hover
                  )}
                >
                  {highlight && (
                    <div className={cx("absolute inset-0 pointer-events-none", highlight)} />
                  )}
                  {isTarget && !square && (
                    <div className="absolute inset-[35%] rounded-full bg-black/20 pointer-events-none" />
                  )}
                  {showSquare && j === 0 && (
                    <div
                      className={cx(
                        "absolute left-1 top-0.5 z-30 text-[10px] md:text-xs font-bold leading-none pointer-events-none",
                        coordinateColor
                      )}
                    >
                      {squareId[1]}
                    </div>
                  )}
                  {showSquare && i === 7 && (
                    <div
                      className={cx(
                        "absolute right-1 bottom-0.5 z-30 text-[10px] md:text-xs font-bold leading-none pointer-events-none",
                        coordinateColor
                      )}
                    >
                      {squareId[0]}
                    </div>
                  )}
                  {isPromotionSource && (
                    <div
                      className={cx(
                        "absolute -top-full z-50 flex flex-col gap-1 rounded-xl border-4 p-2 shadow-xl",
                        theme?.promotion.panel ?? "bg-white border-zinc-700",
                        promotionMenuPosition
                      )}
                      role="dialog"
                      aria-label="Choose a promotion piece"
                    >
                      {(["q", "r", "b", "n"] as const).map((piece) => (
                        <button
                          key={piece}
                          type="button"
                          aria-label={
                            piece === "q"
                              ? "Queen"
                              : piece === "r"
                                ? "Rook"
                                : piece === "b"
                                  ? "Bishop"
                                  : "Knight"
                          }
                          onClick={() => choosePromotion(piece)}
                          className={cx(
                            "size-16 rounded-lg p-1 cursor-pointer md:size-20",
                            theme?.promotion.option ??
                              "bg-zinc-100 border-zinc-500 hover:bg-zinc-200"
                          )}
                        >
                          <img
                            className="size-full"
                            src={`/media/pieces/${piece}${chess.turn()}.png`}
                            alt=""
                          />
                        </button>
                      ))}
                    </div>
                  )}
                  {square && (
                    <div
                      key={square.color + square.type}
                      className={cx("relative h-full w-full", slide ? "z-20" : "z-10")}
                      draggable
                      onDragStart={() => handleDragStart(squareId)}
                    >
                      <motion.img
                        className={cx(
                          "h-full w-full",
                          square.color === "b" ? "drop-shadow-lg/40" : "drop-shadow-md/80"
                        )}
                        src={`/media/pieces/${square.type + square.color}.png`}
                        initial={slide ?? false}
                        animate={{ x: "0%", y: "0%" }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
};