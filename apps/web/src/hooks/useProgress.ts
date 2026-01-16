import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { progressApi, UpdateProgressInput } from "@/lib/api";

export function useProgress() {
  return useQuery({
    queryKey: ["progress"],
    queryFn: () => progressApi.get(),
    refetchInterval: 30000, // Refetch every 30 seconds
  });
}

export function useUpdateProgress() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: UpdateProgressInput) => progressApi.update(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["progress"] });
    },
  });
}
