import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type InsertSubscriber } from "@shared/routes";

export function useSubscribers() {
  return useQuery({
    queryKey: [api.subscribers.list.path],
    queryFn: async () => {
      const res = await fetch(api.subscribers.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch subscribers");
      return api.subscribers.list.responses[200].parse(await res.json());
    },
  });
}

export function useCreateSubscriber() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: InsertSubscriber) => {
      const validated = api.subscribers.create.input.parse(data);
      const res = await fetch(api.subscribers.create.path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });
      
      if (!res.ok) {
        if (res.status === 400) {
          const error = api.subscribers.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to subscribe");
      }
      return api.subscribers.create.responses[201].parse(await res.json());
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.subscribers.list.path] }),
  });
}
