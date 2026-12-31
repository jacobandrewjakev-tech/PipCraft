const browseButton = document.getElementById("browseButton");
const imageInput = document.getElementById("imageInput");
const originalImage = document.getElementById("originalImage");

const canvas = document.getElementById("diceCanvas");
const ctx = canvas.getContext("2d");

canvas.width = 600;
canvas.height = 450;


// Open file picker
browseButton.addEventListener("click", () => {
    imageInput.click();
});


// When image is selected
imageInput.addEventListener("change", (event) => {

    const file = event.target.files[0];

    if (!file) return;


    const reader = new FileReader();


    reader.onload = (e) => {

        originalImage.src = e.target.result;

        originalImage.style.display = "block";


        originalImage.onload = () => {

            createDiceMosaic(originalImage);

        };

    };


    reader.readAsDataURL(file);

});



// Main mosaic generator
function createDiceMosaic(img){


    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    ctx.fillStyle = "#2b2b2b";

    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );



    const columns = 30;


    const dieSize =
        canvas.width / columns;


    const aspect =
        img.height / img.width;


    const rows =
        Math.floor(columns * aspect);



    // Create tiny copy of image
    const sampleCanvas =
        document.createElement("canvas");


    const sampleCtx =
        sampleCanvas.getContext("2d");


    sampleCanvas.width = columns;

    sampleCanvas.height = rows;



    sampleCtx.drawImage(
        img,
        0,
        0,
        columns,
        rows
    );



    const pixels =
        sampleCtx.getImageData(
            0,
            0,
            columns,
            rows
        ).data;



    for(let y = 0; y < rows; y++){


        for(let x = 0; x < columns; x++){


            const index =
                (y * columns + x) * 4;



            const r =
                pixels[index];


            const g =
                pixels[index + 1];


            const b =
                pixels[index + 2];



            const brightness =
                (r * 0.299) +
                (g * 0.587) +
                (b * 0.114);



            const face =
                brightnessToDie(brightness);



            drawDie(

                x * dieSize + dieSize / 2,

                y * dieSize + dieSize / 2,

                dieSize * 0.9,

                face

            );


        }

    }

}




// Convert brightness into die face
function brightnessToDie(brightness){


    const value =
        brightness / 255;



    // Black dice with white pips:
    // brighter = more pips

    if(value < .17) return 1;

    if(value < .34) return 2;

    if(value < .51) return 3;

    if(value < .68) return 4;

    if(value < .85) return 5;


    return 6;

}




// Draw one die
function drawDie(x,y,size,face){


    const half =
        size / 2;



    // Shadow

    ctx.shadowColor =
        "rgba(0,0,0,.5)";

    ctx.shadowBlur = 12;

    ctx.shadowOffsetY = 5;



    ctx.fillStyle =
        "#050505";



    ctx.beginPath();

    ctx.roundRect(
        x-half,
        y-half,
        size,
        size,
        size*.18
    );

    ctx.fill();



    ctx.shadowColor =
        "transparent";



    drawPips(
        x,
        y,
        size,
        face
    );

}




// Draw dots on dice
function drawPips(x,y,size,face){


    const offset =
        size * .25;


    const pipSize =
        size * .08;



    const positions = {


        1:[[0,0]],


        2:[
            [-offset,-offset],
            [offset,offset]
        ],


        3:[
            [-offset,-offset],
            [0,0],
            [offset,offset]
        ],


        4:[
            [-offset,-offset],
            [offset,-offset],
            [-offset,offset],
            [offset,offset]
        ],


        5:[
            [-offset,-offset],
            [offset,-offset],
            [0,0],
            [-offset,offset],
            [offset,offset]
        ],


        6:[
            [-offset,-offset],
            [offset,-offset],
            [-offset,0],
            [offset,0],
            [-offset,offset],
            [offset,offset]
        ]

    };



    ctx.fillStyle =
        "white";



    positions[face].forEach(p => {


        ctx.beginPath();


        ctx.arc(
            x+p[0],
            y+p[1],
            pipSize,
            0,
            Math.PI*2
        );


        ctx.fill();


    });

}