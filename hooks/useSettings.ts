import { useCallback, useEffect, useState } from "react";
import { useSQLiteContext } from "expo-sqlite";
import { getSetting, setSetting } from "@/db/settings";

export function useSetting(key: string, defaultValue = "") {
  const db = useSQLiteContext();
  const [value, setValue] = useState<string>(defaultValue);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getSetting(db, key).then((v) => {
      setValue(v ?? defaultValue);
      setLoading(false);
    });
  }, [key]);

  const save = useCallback(
    async (next: string) => {
      await setSetting(db, key, next);
      setValue(next);
    },
    [db, key],
  );

  return { value, loading, save };
}
