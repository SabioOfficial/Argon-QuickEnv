#!/usr/bin/env node
const { program } = require("commander");
const fs = require("fs");
const { execSync } = require("child_process");
const path = require("path");

// helper to safely write files (wouldve been fine if i just made it corrupt your hard drive)
function writeFile(filename, content) {
  fs.writeFileSync(filename, content, { flag: "w" });
}

program
  .name("quickenv")
  .description("Argon QuickEnv - Bootstrap new dev projects fast 🚀") // yes i use emojis cry about it
  .version("1.0.0");

program
  .command("create <name>")
  .option("--template <template>", "Choose template (node, react, python)", "node")
  .action((name, options) => {
    const dir = path.resolve(process.cwd(), name);

    if (fs.existsSync(dir)) {
      console.error(`❌ Directory ${name} already exists.`);
      process.exit(1);
    }

    fs.mkdirSync(dir);
    process.chdir(dir);

    console.log(`📂 Creating project: ${name}`);
    writeFile("README.md", `# ${name}\nGenerated with Argon QuickEnv 🚀`);
    writeFile(".editorconfig", "root = true\n[*]\nindent_style = space\nindent_size = 2"); // im sorry. get space idented
    writeFile(".gitignore", "node_modules\n.env\n__pycache__/\n");

    // template logic ong best template logic
    switch (options.template) {
      case "node":
        execSync("npm init -y", { stdio: "inherit" });
        fs.mkdirSync("src");
        writeFile("src/index.js", `console.log("Hello ${name}!");`);
        break;
      
      case "react":
        execSync("npx create-react-app .", { stdio: "inherit" });
        break;

      case "python":
        fs.mkdirSync("src");
        writeFile("src/main.py", `print("Hello ${name}!")`);
        writeFile("requirements.txt", "");
        break;

      default:
        console.log(`⚠️ Unknown template: ${options.template}`);
    }

    console.log(`✅ Project ${name} created with template ${options.template}`);
  });

program.parse();