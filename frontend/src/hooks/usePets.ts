import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../api/client";
import { useAuth } from "../context/AuthContext";

export function usePets() {
  const qc = useQueryClient();
  const { token } = useAuth();

  const petsQuery = useQuery({
    queryKey: ["pets"],
    queryFn: async () => {
      const res = await api.get("/pets");
      return res.data;
    },
  });

  const adoptMutation = useMutation({
    mutationFn: async (id: number) => {
      await api.patch(
        `/pets/${id}/adopt`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
    },
    onSuccess: () => qc.invalidateQueries(["pets"]),
  });

  return { petsQuery, adoptMutation };
}
