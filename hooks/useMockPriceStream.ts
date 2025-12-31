import { useEffect, useState } from "react";

export function useMockPriceStream(initialPrice: number) {
  const [price, setPrice] = useState(initialPrice);
  const [prevPrice, setPrevPrice] = useState(initialPrice);
  const [history, setHistory] = useState<number[]>(Array(10).fill(initialPrice));

  useEffect(() => {
    const interval = setInterval(() => {
      setPrevPrice(price);
      const change = (Math.random() - 0.5) * 0.02 * price;
      const newPrice = Math.max(price + change, 0);
      setPrice(newPrice);

      setHistory((h) => [...h.slice(-9), newPrice]);
    }, 1000);

    return () => clearInterval(interval);
  }, [price]);

  return { price, prevPrice, history };
}
