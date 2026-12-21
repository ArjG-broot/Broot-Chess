type SearchRequest = {
  fen: string;
  depth: number;
  resolve: (move: string) => void;
};

type ActiveSearch = SearchRequest & {
  discard: boolean;
};

let worker: Worker | null = null;
let initPromise: Promise<void> | null = null;
let activeSearch: ActiveSearch | null = null;
let pendingSearch: SearchRequest | null = null;

function createWorker(): Promise<void> {
  if (initPromise) {
    return initPromise;
  }

  initPromise = new Promise<void>((resolve, reject) => {
    worker = new Worker("/stockfish/stockfish-19-lite-single.js");

    let uciOkReceived = false;

    worker.onmessage = (event: MessageEvent) => {
      const line = String(event.data).trim();

      if (!uciOkReceived && line === "uciok") {
        uciOkReceived = true;
        worker?.postMessage("isready");
        return;
      }

      if (uciOkReceived && line === "readyok") {
        resolve();
        return;
      }

      if (line.startsWith("bestmove")) {
        if (!activeSearch) {
          return;
        }

        const move = line.split(/\s+/)[1];
        const completedSearch = activeSearch;
        activeSearch = null;

        if (completedSearch.discard || move === "(none)") {
          completedSearch.resolve("");
        } else {
          completedSearch.resolve(move);
        }

        if (pendingSearch) {
          const nextSearch = pendingSearch;
          pendingSearch = null;
          startSearch(nextSearch);
        }
      }
    };

    worker.onerror = (event) => {
      event.preventDefault();
      const error = new Error(
        `Stockfish worker error: ${event.message || "unknown worker error"}`
      );

      if (activeSearch) {
        activeSearch.resolve("");
      }
      if (pendingSearch) {
        pendingSearch.resolve("");
      }
      activeSearch = null;
      pendingSearch = null;

      worker?.terminate();
      worker = null;
      initPromise = null;
      reject(error);
    };

    worker.postMessage("uci");
  });

  return initPromise;
}

function startSearch(request: SearchRequest) {
  if (!worker) {
    request.resolve("");
    return;
  }

  activeSearch = { ...request, discard: false };
  worker.postMessage(`position fen ${request.fen}`);
  worker.postMessage(`go depth ${request.depth}`);
}

export function getBestMove(fen: string, depth: number): Promise<string> {
  return createWorker()
    .then(
      () =>
        new Promise<string>((resolve) => {
          const safeDepth =
            Number.isFinite(depth) && depth > 0 ? Math.floor(depth) : 1;
          const request: SearchRequest = {
            fen,
            depth: safeDepth,
            resolve,
          };

          if (activeSearch) {
            if (pendingSearch) {
              pendingSearch.resolve("");
            }

            pendingSearch = request;
            activeSearch.discard = true;
            worker?.postMessage("stop");
            return;
          }

          startSearch(request);
        })
    )
    .catch((error) => {
      console.error(error);
      return "";
    });
}
