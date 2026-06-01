import { useState, useEffect } from "react";

const API_KEY = "a4591615eamsh7c5a21816536d04p1862cajsn25e7b053063c";
const BASE_URL = "https://exercisedb.p.rapidapi.com";

const OPTIONS = {
  method: "GET",
  headers: {
    "x-rapidapi-key": API_KEY,
    "X-RapidAPI-Host": "exercisedb.p.rapidapi.com",
  },
};

export function useExercises({ search, equipment, muscle }) {
  const [exercises, setExercises] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchExercises() {
      setLoading(true);
      setError(null);

      try {
        let url = `${BASE_URL}/exercises?limit=80&offset=0`;

        // If filtering by muscle group, use that endpoint
        if (muscle && muscle !== "all") {
          url = `${BASE_URL}/exercises/bodyPart/${muscle}?limit=80`;
        }

        const res = await fetch(url, { ...OPTIONS, signal: controller.signal });

        if (!res.ok) throw new Error("Failed to fetch exercises");

        let data = await res.json();

        // Filter by search text (client-side)
        if (search.trim()) {
          const q = search.toLowerCase();
          data = data.filter(
            (ex) =>
              ex.name.toLowerCase().includes(q) ||
              ex.target.toLowerCase().includes(q) ||
              ex.equipment.toLowerCase().includes(q)
          );
        }

        // Filter by equipment (client-side)
        if (equipment && equipment !== "all") {
          data = data.filter((ex) => ex.equipment === equipment);
        }

        setExercises(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    }

    // Debounce search so we don't fetch on every keystroke
    const timer = setTimeout(fetchExercises, 400);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [search, equipment, muscle]);

  return { exercises, loading, error };
}
