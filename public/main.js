let id = 1;

function randomizeInfo() {
    document.getElementById("un-gpa").value = Math.round(Math.random() * 4 * 100) / 100;
    document.getElementById("w-gpa").value = Math.round(Math.random() * 6 * 100) / 100;
    document.getElementById("sat").value = (Math.floor(Math.random() * (160 - 40 + 1)) + 40) * 10;
    document.getElementById("act").value = (Math.floor(Math.random() * (32 - 1 + 1)) + 1);
    document.getElementById("ap").value = (Math.floor(Math.random() * (14 - 0 + 1)) + 0);
    document.getElementById("rank").value = (Math.floor(Math.random() * (100 - 0 + 1)) + 0);
    document.getElementById("grade").value = (Math.floor(Math.random() * (12 - 9 + 1)) + 9);
}

async function searchColleges() {
    document.querySelector('#search-results tbody').innerHTML = '';
    const url = "https://collegecalcai.com/mcp";

    const query = document.getElementById("query").value.trim();
    const state = document.getElementById("school-state").value;
    const type = document.getElementById("type").value;
    const minAcceptanceRate = document.getElementById("minacc").value;
    const maxAcceptanceRate = document.getElementById("maxacc").value;

    const args = {
        ...(query && { query }),
        ...(state && { state }),
        ...(type && { type }),
        ...(minAcceptanceRate && { minAcceptanceRate }),
        ...(maxAcceptanceRate && { maxAcceptanceRate }),
        limit: 20
    }

    // console.log(args);
    // console.log(JSON.stringify(args));

    const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            jsonrpc: "2.0",
            id: id,
            method: "tools/call",
            params: {
                name: "search_colleges",
                arguments: args,
                _meta: { progressToken: id},
            },
        }),
    });
    id++;

    const result = await response.json();
    // console.log(result);
    // console.log(result.result.structuredContent.colleges)
    const tbody = document.querySelector("#search-results tbody");
    result.result.structuredContent.colleges.forEach((college) => {
        const newRow = tbody.insertRow();
        const school = newRow.insertCell(0);
        const state = newRow.insertCell(1);
        const type = newRow.insertCell(2);
        const acceptanceRate = newRow.insertCell(3);
        const sat = newRow.insertCell(4);
        const add = newRow.insertCell(5);

        school.textContent = college.name;
        state.textContent = college.state;
        type.textContent = college.type.charAt(0).toUpperCase() + college.type.slice(1);
        acceptanceRate.textContent = college.acceptanceRate + '%';
        sat.textContent = college.sat75thPercentile;
        const btn = document.createElement("button");
        btn.textContent = "+";
        btn.className = "button-3";
        btn.onclick = () => addSchool(college.name,college.state,college.type,college.acceptanceRate,college.sat75thPercentile);
        add.appendChild(btn);
        // console.log(college);
    });

    document.getElementById("search-container").style.display = "flex";
    document.getElementById("search-results").style.display = "table";
}

function addSchool(school,state,type,accept,sat) {
    const tbody = document.querySelector("#chance-table tbody");
    if (tbody.rows.length >= 20) {
        alert("You cannot see data for more than 20 schools at once.")
        return;
    }
    for (const row of tbody.rows) {
        if(row.cells[0].textContent == school) {
            alert("You cannot add a school more than once.")
            return;
        }
    }
    const newRow = tbody.insertRow();
    const school_cell = newRow.insertCell(0);
    const state_cell = newRow.insertCell(1);
    const type_cell = newRow.insertCell(2);
    const accept_cell = newRow.insertCell(3);
    const sat_cell = newRow.insertCell(4);
    const legacy_cell = newRow.insertCell(5);
    const athlete_cell = newRow.insertCell(6);
    const round_cell = newRow.insertCell(7);
    newRow.insertCell(8);
    newRow.insertCell(9);
    const remove_cell = newRow.insertCell(10);

    school_cell.textContent = school;
    state_cell.textContent = state;
    type_cell.textContent = type.charAt(0).toUpperCase() + type.slice(1);
    accept_cell.textContent = accept + '%';
    sat_cell.textContent = sat;

    const legacy_check = document.createElement("input");
    legacy_check.type = "checkbox";
    legacy_check.name = "legacy";
    legacy_check.value = "true";
    legacy_cell.appendChild(legacy_check);

    const athlete_check = document.createElement("input");
    athlete_check.type = "checkbox";
    athlete_check.name = "athlete";
    athlete_check.value = "true";
    athlete_cell.appendChild(athlete_check);

    const round_list = document.createElement("select");
    const decisions = ["Regular Decision","Early Action","Early Decision","REA/SCEA","Rolling"];
    decisions.forEach((decision) => {
        const option = document.createElement("option");
        option.value = decision;
        option.textContent = decision;
        round_list.appendChild(option);
    })
    round_cell.appendChild(round_list);

    const btn = document.createElement("button");
    btn.textContent = "-";
    btn.className = "button-44";
    btn.onclick = () => removeSchool(school);
    remove_cell.appendChild(btn);

    document.getElementById("chance-table").style.display = "table";
}

function removeSchool(school) {
  const table = document.getElementById("chance-table");
  const rows = table.querySelectorAll('tbody tr');

  rows.forEach(row => {
    const cell = row.cells[0];
    if (cell && cell.textContent.trim() == school) {
      row.remove();
    }
  });
}


function hideTable() {
    const table = document.getElementById("search-results");
    const subtitle = document.getElementById("table-subtitle");
    const button = document.getElementById("hideTable");

    if(table.style.display == "table") {
        console.log("Trying to hide");
        table.style.display = "none";
        subtitle.style.display = "none";
        button.textContent = "Show Table";
    } else {
        console.log("Trying to show");
        table.style.display = "table";
        subtitle.style.display = "flex";
        button.textContent = "Hide Table";
    }
}

async function calculateChances() {
    const url = "https://collegecalcai.com/mcp";

    const gpa = document.getElementById("un-gpa").value;
    const weightedGpa = document.getElementById("w-gpa").value;
    const homeState = document.getElementById("homestate").value;
    const tbody = document.querySelector("#chance-table tbody");

    if(gpa == "" && weightedGpa == "") {
        alert("Please provide at least one GPA (weighted or unweighted) to calculate.");
        return;
    }
    if(tbody.rows.length == 0) {
        alert("Please select a school first.");
        return;
    }
    const r = await fetch(`/api/validate-state?state=${encodeURIComponent(homeState)}`);
    const { valid } = await r.json();
    if (!valid) {
    alert("Please enter a valid US state abbreviation.");
    return;
    }


    
    const extra_tbody = document.querySelector('#extra-info tbody')
    extra_tbody.innerHTML = '';

    const sat = document.getElementById("sat").value;
    const act = document.getElementById("act").value;
    const apCourses = document.getElementById("ap").value;
    const classRankPercent = document.getElementById("rank").value;
    const grade = document.getElementById("grade").value;
    const firstGen = (document.getElementById("firstgen").value === "true");

    for (const row of tbody.rows) {
        const school = row.cells[0].textContent;
        const legacy = row.cells[5].querySelector('input[type="checkbox"]').checked;
        const athlete = row.cells[6].querySelector('input[type="checkbox"]').checked;
        const round = row.cells[7].querySelector('select').value;

        const args = {
            ...(school && { school }),
            ...(gpa && { gpa }),
            ...(weightedGpa && { weightedGpa }),
            ...(sat && { sat }),
            ...(act && { act }),
            ...(apCourses && { apCourses }),
            ...(classRankPercent && { classRankPercent }),
            ...(grade && { grade }),
            ...(homeState && { homeState }),
            ...(firstGen && { firstGen }),
            ...(legacy && { legacy }),
            ...(athlete && { athlete }),
            ...(round && { round }),
        }

        console.log(args);

        const response = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                jsonrpc: "2.0",
                id: id,
                method: "tools/call",
                params: {
                    name: "estimate_admission_chances",
                    arguments: args,
                    _meta: { progressToken: id},
                },
            }),
        });
        id++;

        const result = await response.json();
        console.log(result);

        row.cells[8].textContent = result.result.structuredContent.estimate.chancePercent + '%';
        row.cells[9].textContent = result.result.structuredContent.estimate.verdict.charAt(0).toUpperCase() + result.result.structuredContent.estimate.verdict.slice(1);

        // populate extra info table

        const newRow = extra_tbody.insertRow();
        const school_x = newRow.insertCell(0);
        const chance = newRow.insertCell(1);
        const city = newRow.insertCell(2);
        const setting = newRow.insertCell(3);
        const costOfAttendance = newRow.insertCell(4);
        const netPriceAfterAid = newRow.insertCell(5);
        const satMiddle50 = newRow.insertCell(6);
        const actMiddle50 = newRow.insertCell(7);
        const testPolicy = newRow.insertCell(8);
        const undergraduates = newRow.insertCell(9);
        const applied = newRow.insertCell(10);
        const admitted = newRow.insertCell(11);
        const enrolled = newRow.insertCell(12);
        const graduationRatePercent = newRow.insertCell(13);
        const medianEarnings10yr = newRow.insertCell(14);
        const dataYear = newRow.insertCell(15);

        if (result.result.structuredContent.facts == null) {
            for (const cell of newRow.cells) {
                cell.textContent = "-";
            }
            school_x.textContent = row.cells[0].textContent;
            continue;
        }

        const a = document.createElement("a");
        if (result.result.structuredContent.facts.officialSite != null){
            a.href = result.result.structuredContent.facts.officialSite;
        }
        a.textContent = school;
        school_x.appendChild(a);

        chance.textContent = row.cells[8].textContent;
        city.textContent = result.result.structuredContent.facts.city + ", " + row.cells[1].textContent;
        setting.textContent = result.result.structuredContent.facts.setting.charAt(0).toUpperCase() + result.result.structuredContent.facts.setting.slice(1);
        if (result.result.structuredContent.facts.costOfAttendance != null) {
            costOfAttendance.textContent = "$" + result.result.structuredContent.facts.costOfAttendance;
        } else {
            costOfAttendance.textContent = "-";
        }
        if (result.result.structuredContent.facts.netPriceAfterAid != null) {
            netPriceAfterAid.textContent = "$" + result.result.structuredContent.facts.netPriceAfterAid;
        } else {
            netPriceAfterAid.textContent = "-";

        }
        if (result.result.structuredContent.facts.satMiddle50 != null){
            satMiddle50.textContent = result.result.structuredContent.facts.satMiddle50[0] + "-" + result.result.structuredContent.facts.satMiddle50[1];
        } else {
            satMiddle50.textContent = "-";
        }
        if (result.result.structuredContent.facts.actMiddle50 != null){
            actMiddle50.textContent = result.result.structuredContent.facts.actMiddle50[0] + "-" + result.result.structuredContent.facts.actMiddle50[1];
        } else {
            actMiddle50.textContent = "-";
        }
        if (result.result.structuredContent.facts.testPolicy != null) {
            testPolicy.textContent = result.result.structuredContent.facts.testPolicy.charAt(0).toUpperCase() + result.result.structuredContent.facts.testPolicy.slice(1);
        } else {
            testPolicy.textContent = "-";
        }
        if (result.result.structuredContent.facts.undergraduates != null) {
            undergraduates.textContent = result.result.structuredContent.facts.undergraduates;
        } else {
            undergraduates.textContent = "-";
        }
        if (result.result.structuredContent.facts.applied != null) {
            applied.textContent = result.result.structuredContent.facts.applied;
        } else {
            applied.textContent = "-";
        }
        if (result.result.structuredContent.facts.admitted != null) {
            admitted.textContent = result.result.structuredContent.facts.admitted;
        } else {
            admitted.textContent = "-";
        }
        if (result.result.structuredContent.facts.enrolled != null) {
            enrolled.textContent = result.result.structuredContent.facts.enrolled;
        } else {
            enrolled.textContent = "-";
        }
        if (result.result.structuredContent.facts.graduationRatePercent != null) {
            graduationRatePercent.textContent = result.result.structuredContent.facts.graduationRatePercent + '%';
        } else {
            graduationRatePercent.textContent = "-";
        }
        if (result.result.structuredContent.facts.medianEarnings10yr != null) {
            medianEarnings10yr.textContent = '$' + result.result.structuredContent.facts.medianEarnings10yr;
        } else {
            medianEarnings10yr.textContent = "-";
        }
        dataYear.textContent = result.result.structuredContent.facts.dataYear;
    }
    document.getElementById("info-title").style.display = "block";
    document.getElementById("extra-table-wrapper").style.display = "flex";
    document.getElementById("extra-info").style.display = "table";
}