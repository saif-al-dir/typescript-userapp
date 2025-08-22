import inquirer from 'inquirer';
import consola from 'consola';

// Enum for message variants
enum MessageVariant {
  Success = "success",
  Error = "error",
  Info = "info"
}

// Class for displaying messages
class Message {
  constructor(private content: string) {}

  public show(): void {
    console.log(this.content);
  }

  public capitalize(): void {
    this.content = this.content.charAt(0).toUpperCase() + this.content.slice(1).toLowerCase();
  }

  public toUpperCase(): void {
    this.content = this.content.toUpperCase();
  }

  public toLowerCase(): void {
    this.content = this.content.toLowerCase();
  }

  public static showColorized(variant: MessageVariant, text: string): void {
    consola[variant](text);
  }
}

// Interface for user data
interface User {
  name: string;
  age: number;
}

// Class for managing user data
class UsersData {
  private data: User[] = [];

  public showAll(): void {
    if (this.data.length === 0) {
      console.log("No data...");
    } else {
      console.table(this.data);
    }
  }

  public add(user: User): void {
    if (user.age > 0 && user.name.length > 0) {
      this.data.push(user);
      Message.showColorized(MessageVariant.Success, 'User  has been successfully added!');
    } else {
      Message.showColorized(MessageVariant.Error, 'Wrong data!');
    }
  }

  public remove(name: string): void {
    const index = this.data.findIndex(user => user.name === name);
    if (index !== -1) {
      this.data.splice(index, 1);
      Message.showColorized(MessageVariant.Success, 'User  deleted!');
    } else {
      Message.showColorized(MessageVariant.Error, 'User  not found...');
    }
  }
}

const users = new UsersData();

// Function to start the application
const startApp = async () => {
  console.log("\n");
  console.info("???? Welcome to the UsersApp!");
  console.log("====================================");
  Message.showColorized(MessageVariant.Info, "Available actions");
  console.log("\n");
  console.log("list – show all users");
  console.log("add – add new user to the list");
  console.log("remove – remove user from the list");
  console.log("quit – quit the app");
  console.log("\n");

  const answers = await inquirer.prompt([{
    name: 'action',
    type: 'input',
    message: 'How can I help you?',
  }]);

  switch (answers.action) {
    case 'list':
      users.showAll();
      break;
    case 'add':
      const userInput = await inquirer.prompt([{
        name: 'name',
        type: 'input',
        message: 'Enter name',
      }, {
        name: 'age',
        type: 'input', // Change this to 'input' to allow for string input
        message: 'Enter age',
      }]);
      
      // Convert age to a number
      const user: User = {
        name: userInput.name,
        age: Number(userInput.age) // Ensure age is a number
      };
      
      users.add(user);
      break;
    case 'remove':
      const name = await inquirer.prompt([{
        name: 'name',
        type: 'input',
        message: 'Enter name',
      }]);
      users.remove(name.name);
      break;
    case 'quit':
      Message.showColorized(MessageVariant.Info, "Bye bye!");
      return;
    default:
      console.log("Command not found.");
  }

  startApp(); // Restart the app
}

// Start the application
startApp();
