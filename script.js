const array = [];

while (true) {
  const kiritadi = prompt("Buyruqni kiriting:").toLowerCase();

  if (kiritadi.includes("add")) {
    const osha = kiritadi.split(",")[1]?.trim();
    if (osha) {
      array.push(osha);
    }
  } 
  else if (kiritadi.includes("delete")) {
    const osha = kiritadi.split(",")[1]?.trim();
    const joy = array.indexOf(osha);
    if (joy !== -1) {
      array.splice(joy, 1);
    }
  } 
  else if (kiritadi.includes("stop")) {
    break;
  }
}

console.log(array);
