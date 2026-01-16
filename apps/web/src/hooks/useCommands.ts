import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { commandsApi, CreateCommandInput } from "@/lib/api";

export function useCommands(category?: string) {
  return useQuery({
    queryKey: ["commands", category],
    queryFn: () => commandsApi.getAll(category),
  });
}

export function useCreateCommand() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateCommandInput) => commandsApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["commands"] });
      queryClient.invalidateQueries({ queryKey: ["progress"] });
    },
  });
}

export function useUpdateCommand() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<CreateCommandInput> }) =>
      commandsApi.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["commands"] });
    },
  });
}

export function useDeleteCommand() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => commandsApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["commands"] });
      queryClient.invalidateQueries({ queryKey: ["progress"] });
    },
  });
}
