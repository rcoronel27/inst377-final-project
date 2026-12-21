The Usual App<br>
The Usual App leverages the CollegeCalcAI API to help prospective students figure out their chances of getting into whatever US college they want.<br>
Target browsers are computers, as the tables may not display correctly on phones.<br>
Developer manual is below.<br>

How to run:<br>
Download all the files in the repo and place into a folder.<br>
In youre terminal or VSCode's integrated terminal, make sure Node.js and npm and installed, navigate to the folder with the files then run the following command:<br>
npm install @supabase/supabase-js dotenv express nodemon usa-state-validator<br>
Type npm init<br>
Press enter on the various prompts that come up. For author, put your name.<br>
In the package.json file, in the scripts section, if it is not already there, add<br>
"start": "nodemon -e '*'",<br>
Then type npm start in the terminal.<br>
Go to http://localhost:3000/home.html and you should see the home page!<br>

Future directions for the website:<br>
add sort by ascending and descending for columns on all the tables<br>