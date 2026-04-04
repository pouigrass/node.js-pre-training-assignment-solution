#!/usr/bin/env ts-node

//Test one CLI command
//npx ts-node JS-TS/solutions/index.ts list

import { ToDoManager } from "./todo-manager";

async function main() {
  const manager = new ToDoManager();
  const [command, ...args] = process.argv.slice(2);

  if (!command) {
    console.log(
      "Usage: ts-node JS-TS/solutions/index.ts <init|add|complete|list>",
    );
    return;
  }

  try {
    switch (command) {
      case "init": {
        await manager.init();
        console.log("Demo data seeded");
        break;
      }

      case "add": {
        const [title, ...descriptionParts] = args;
        if (!title) {
          console.log("Title is required");
          return;
        }
        await manager.add(title, descriptionParts.join(" "));
        console.log("Todo added");
        break;
      }

      case "complete": {
        const id = Number(args[0]);
        if (!Number.isInteger(id)) {
          console.log("Valid numeric id is required");
          return;
        }
        await manager.complete(id);
        console.log("Todo status toggled");
        break;
      }

      case "list": {
        const todos = await manager.list();
        console.log(JSON.stringify(todos, null, 2));
        break;
      }

      default: {
        console.log("Unknown command:", command);
        console.log(
          "Usage: ts-node JS-TS/solutions/index.ts <init|add|complete|list>",
        );
        break;
      }
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.log("Error:", message);
  }
}

main();
