import { command } from "$app/server";
import { sleep } from "$lib/utils";

export const getEmail = command(async () => {
  await sleep(500)
  return {
    username: "akilamain28",
    domain: "gmail"
  }
})
