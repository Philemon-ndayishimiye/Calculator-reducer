export const Actions = {
  Add: "adding",
  Sub: "subtract",
  Multi: "multiplication",
  Divid: "division",
};

export default function calculator(num, action) {
  switch (action.type) {
    case Actions.Add:
      return action.payload.num1 + action.payload.num2;

    case Actions.Sub:
      return action.payload.num1 - action.payload.num2;

    case Actions.Multi:
      return action.payload.num1 * action.payload.num2;

    case Actions.Divid:
      return action.payload.num1 / action.payload.num2;
    default:
      return "error happens";
  }
}
