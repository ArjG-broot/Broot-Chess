import { useChessContext } from "./contextHook";
import { getBestMove as getStockfishMove } from "../engine/stockfishClient";

export const useGetBestMove=()=>{
  const {stockFishDepth}=useChessContext()

     async function getBestMove(fen: string) {
       try {
         const move = await getStockfishMove(fen, stockFishDepth);
         if (!move) {
           return null;
         }
         const from = move.slice(0, 2);
         const to = move.slice(2, 4);
         const p = move.slice(4);
         return { from, to, p };
       } catch (err) {
         console.error("Error fetching Stockfish move:", err);
         return null;
       }
     }
   
     return{getBestMove}
    
}