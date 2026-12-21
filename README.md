The Usual App
The Usual App leverages the CollegeCalcAI API to help prospective students figure out their chances of getting into whatever US college they want.
Target browsers are computers, as the tables may not display correctly on phones.
Developer manual is below.

How to run:
Download all the files in the repo and place into a folder.
In youre terminal or VSCode's integrated terminal, make sure Node.js and npm and installed, navigate to the folder with the files then run the following command:
npm install @supabase/supabase-js dotenv express nodemon usa-state-validator
Type 
npm init
Press enter on the various prompts that come up. For author, put your name.
In the package.json file, in the scripts section, if it is not already there, add
"start": "nodemon -e '*'",
Then type npm start in the terminal.
Go to http://localhost:3000/home.html and you should see the home page!

Future directions for the website:
add sort by ascending and descending for columns on all the tables