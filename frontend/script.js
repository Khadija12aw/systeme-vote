const api = "http://localhost:3000/api";

/* PAGE CANDIDATS */

async function chargerCandidats(){

    const response =
        await fetch(`${api}/candidats`);

    const candidats =
        await response.json();

    const div =
        document.getElementById("candidats");

    if(!div) return;

    candidats.forEach(candidat=>{

        div.innerHTML += `
        <div class="carte">

            <img src="images/${candidat.photo}">

            <div class="carte-content">

                <h3>${candidat.nom}</h3>

                <p>${candidat.programme}</p>

                <a href="vote.html?id=${candidat.id}">
                    <button>Voter</button>
                </a>

            </div>

        </div>
        `;

    });

}

chargerCandidats();

/* PAGE VOTE */

async function chargerSelect(){

    const select =
        document.getElementById("candidatSelect");

    if(!select) return;

    const response =
        await fetch(`${api}/candidats`);

    const candidats =
        await response.json();

    candidats.forEach(candidat=>{

        select.innerHTML += `
        <option value="${candidat.id}">
            ${candidat.nom}
        </option>
        `;

    });

}

chargerSelect();

async function voter(){

    const etudiantId =
        document.getElementById("etudiantId").value;

    const candidatId =
        document.getElementById("candidatSelect").value;

    const response =
        await fetch(`${api}/vote`,{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({
                etudiantId,
                candidatId
            })

        });

    const data =
        await response.json();

    document.getElementById("message")
        .innerText = data.message;

}

/* PAGE RESULTATS */

async function chargerResultats(){

    const div =
        document.getElementById("resultats");

    if(!div) return;

    const response =
        await fetch(`${api}/resultats`);

    const resultats =
        await response.json();

    resultats.forEach(r=>{

        div.innerHTML += `
        <div class="resultat-card">
            <h3>${r.nom}</h3>
            <p>${r.total} vote(s)</p>
        </div>
        `;

    });

}

chargerResultats();