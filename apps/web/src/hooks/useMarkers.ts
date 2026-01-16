import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { markersApi, CreateMarkerInput } from "@/lib/api";

export function useMarkers() {
  return useQuery({
    queryKey: ["markers"],
    queryFn: () => markersApi.getAll(),
  });
}

export function useCreateMarker() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateMarkerInput) => markersApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["markers"] });
      queryClient.invalidateQueries({ queryKey: ["progress"] });
    },
  });
}

export function useDeleteMarker() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => markersApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["markers"] });
      queryClient.invalidateQueries({ queryKey: ["progress"] });
    },
  });
}
