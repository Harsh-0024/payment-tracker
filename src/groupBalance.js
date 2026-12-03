// Trip-group balances, shared by the desktop group list (GroupsPage) and the phone's Groups tab.
// The group's owner is "__me__" in paid_by and shares; a member who joined is their own name.
export const ME = "__me__";
const round2 = (x) => Math.round(x * 100) / 100;

export function computeBalances(names, expenses) {
  const bal = {};
  names.forEach((n) => (bal[n] = 0));
  expenses.forEach((e) => {
    bal[e.paid_by] = (bal[e.paid_by] || 0) + Number(e.amount);
    Object.entries(e.shares).forEach(([n, s]) => {
      bal[n] = (bal[n] || 0) - Number(s);
    });
  });
  Object.keys(bal).forEach((k) => (bal[k] = round2(bal[k])));
  return bal;
}

// Your own balance in one trip group: what the desktop list shows, shared with the phone's Groups tab.
export function myGroupBalance(group, memberRows, items, myId) {
  const meKey = group.user_id === myId ? ME : (memberRows.find((m) => m.member_user_id === myId) || {}).name;
  if (!meKey) return 0;
  const names = memberRows.map((m) => m.name);
  const everyone = [...new Set([ME, ...names, ...items.flatMap((e) => [e.paid_by, ...Object.keys(e.shares || {})])])];
  return computeBalances(everyone, items)[meKey] || 0;
}
