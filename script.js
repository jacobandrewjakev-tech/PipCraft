const browseButton =
document.getElementById("browseButton");

const imageInput =
document.getElementById("imageInput");

const originalImage =
document.getElementById("originalImage");

const canvas =
document.getElementById("diceCanvas");

const ctx =
canvas.getContext("2d");


canvas.width = 600;
canvas.height = 450;


const diceWidthSlider =
document.getElementById("diceWidth");

const diceWidthValue =
document.getElementById("diceWidthValue");


let currentImage = null;


// Dice cache
const diceCache = {};



browseButton.onclick = () => {

    imageInput.click();

};



imageInput.onchange = e => {


    const file =
    e.target.files[0];


    if(!file) return;



    const reader =
    new FileReader();



    reader.onload = event => {


        originalImage.src =
        event.target.result;



        originalImage.onload = () => {


            currentImage =
            originalImage;


            createDiceCache();


            createDiceMosaic();

        };


    };


    reader.readAsDataURL(file);


};



diceWidthSlider.oninput = () => {


    diceWidthValue.textContent =
    diceWidthSlider.value;


    if(currentImage){

        createDiceMosaic();

    }


};

function createDiceMosaic(){


    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    const columns =
    Number(diceWidthSlider.value);



    const aspect =
    currentImage.height /
    currentImage.width;



    const rows =
    Math.floor(columns * aspect);



    const dieSize =
    canvas.width / columns;



    const sample =
    document.createElement("canvas");


    const sampleCtx =
    sample.getContext("2d");



    sample.width =
    columns;


    sample.height =
    rows;



    sampleCtx.drawImage(
        currentImage,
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



    for(let y=0;y<rows;y++){


        for(let x=0;x<columns;x++){


            const i =
            (y * columns + x) * 4;



            const brightness =
            pixels[i] * .299 +
            pixels[i+1] * .587 +
            pixels[i+2] * .114;



            const face =
            brightnessToDie(brightness);



            ctx.drawImage(

                diceCache[face],

                x * dieSize,

                y * dieSize,

                dieSize,

                dieSize

            );


        }

    }


}

function createDiceCache(){


    const size = 100;


    for(let face=1; face<=6; face++){


        const dieCanvas =
        document.createElement("canvas");


        const dieCtx =
        dieCanvas.getContext("2d");



        dieCanvas.width =
        size;


        dieCanvas.height =
        size;



        drawCachedDie(
            dieCtx,
            size/2,
            size/2,
            size*.9,
            face
        );



        diceCache[face] =
        dieCanvas;


    }


}




function drawCachedDie(ctx,x,y,size,face){


    const half =
    size/2;



    ctx.shadowColor =
    "rgba(0,0,0,.5)";


    ctx.shadowBlur = 10;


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
        ctx,
        x,
        y,
        size,
        face
    );


}

function drawPips(ctx,x,y,size,face){


    const o =
    size*.25;


    const r =
    size*.08;



    const map = {


        1:[[0,0]],


        2:[[-o,-o],[o,o]],


        3:[[-o,-o],[0,0],[o,o]],


        4:[
            [-o,-o],
            [o,-o],
            [-o,o],
            [o,o]
        ],


        5:[
            [-o,-o],
            [o,-o],
            [0,0],
            [-o,o],
            [o,o]
        ],


        6:[
            [-o,-o],
            [o,-o],
            [-o,0],
            [o,0],
            [-o,o],
            [o,o]
        ]

    };



    ctx.fillStyle =
    "white";



    map[face].forEach(p=>{


        ctx.beginPath();


        ctx.arc(
            x+p[0],
            y+p[1],
            r,
            0,
            Math.PI*2
        );


        ctx.fill();


    });


}





function brightnessToDie(value){


    const b =
    value / 255;



    if(b < .17) return 1;

    if(b < .34) return 2;

    if(b < .51) return 3;

    if(b < .68) return 4;

    if(b < .85) return 5;


    return 6;

}