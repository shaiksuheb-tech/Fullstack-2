const postInput = document.getElementById("postInput");
const charCount = document.getElementById("charCount");
const feedback = document.getElementById("feedback");

const limits = {

    twitter:280,
    facebook:600,
    instagram:200,
    linkedin:300

};

postInput.addEventListener("input", update);

document.querySelectorAll("input[type='checkbox']").forEach(box => {

    box.addEventListener("change", update);

});

function update() {

    const text = postInput.value;

    const length = text.length;

    charCount.innerHTML = length + " Characters";

    feedback.innerHTML = "";

    const selected =
        document.querySelectorAll("input[type='checkbox']:checked");

    if(selected.length===0){

        feedback.innerHTML =
        "<p class='warning'>⚠ Please select at least one platform.</p>";

        return;

    }

    selected.forEach(platform=>{

        const name = platform.value;

        const limit = limits[name];

        if(length<=limit){

            feedback.innerHTML +=

            `<p class="success">

            ✅ ${name.toUpperCase()} :
            Valid
            (${length}/${limit})

            </p>`;

        }

        else{

            feedback.innerHTML +=

            `<p class="error">

            ❌ ${name.toUpperCase()} :
            Exceeded by
            ${length-limit}
            characters

            </p>`;

        }

    });

}

document.getElementById("publishBtn").addEventListener("click",()=>{

    const selected =
    document.querySelectorAll("input[type='checkbox']:checked");

    if(selected.length==0){

        alert("Please select a platform.");

        return;

    }

    let valid=true;

    selected.forEach(platform=>{

        if(postInput.value.length>limits[platform.value]){

            valid=false;

        }

    });

    if(valid){

        alert("🎉 Post Published Successfully!");

    }

    else{

        alert("Please fix validation errors before publishing.");

    }

});