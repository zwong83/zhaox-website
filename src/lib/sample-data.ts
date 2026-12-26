export const customers = [{id:1,name:"Ari"}, {id:2,name:"Jo"}, {id:3,name:"Lin"}];
export const orders = [
  {id:101, customerId:1, item:"Keyboard"},
  {id:102, customerId:1, item:"Mouse"},
  {id:103, customerId:2, item:"Monitor"},
];

export function getOrder(input: string) {
  if (!/^[1-9]\d*$/.test(input)) return {status: "400 Bad Request", data: {error:"Use a positive integer without leading zeros."}};
  const order = orders.find(item => String(item.id) === input);
  return order ? {status:"200 OK", data:order} : {status:"404 Not Found", data:{error:"Order not found."}};
}

export function joinOrders(includeAll: boolean) {
  return customers.flatMap<{customer: string; order: number | null}>(customer => {
    const rows = orders.filter(order => order.customerId === customer.id);
    return rows.length || !includeAll
      ? rows.map(order => ({ customer:customer.name, order:order.id }))
      : [{ customer:customer.name, order:null }];
  });
}

type CacheState = { now: number; value: number; stored: number | null; expiry:number; status:string };
export const initialCache: CacheState = { now:0, value:1, stored:null, expiry:0, status:"Ready to read" };

type Action = {type:"read"; ttl:number} | {type:"advance" | "update" | "reset"};
export function cacheStep(state: CacheState, action: Action): CacheState {
  switch (action.type) {
    case "reset": return initialCache;
    case "advance": return {...state, now:state.now+5, status:"Clock advanced by 5 seconds"};
    case "update": return {...state, value:state.value+1, status:"Database updated"};
    case "read":
      if (state.stored !== null && state.now < state.expiry) {
        return {...state, status:"Hit · 5 ms · v" + state.stored + (state.value !== state.stored ? " (stale)" : " (current)")};
      }
      return {...state, stored:state.value, expiry:state.now + action.ttl, status:"Miss · 85 ms · loaded v" + state.value};
  }
}
