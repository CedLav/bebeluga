const rows = 3;
const columns = 4;
const numberOfShuffes = 100;


const imgOrder = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'];

for (let r = 0; r < rows; r++) {
    for (let c = 0; c < columns; c++){
        const tile = document.createElement('img');
        tile.id = r.toString() + '-' + c.toString();
        tile.src = './assets/images/' + imgOrder.shift() + '.png';

        document.getElementById('board').append(tile);
    };
};

document.addEventListener('keydown', swap);
document.querySelector('.btn').addEventListener('click', shuffle);

function swap(e) {
    const imgEls = document.querySelectorAll('img');
    let imgId = '';

    imgEls.forEach(img => {
        if (img.src.includes('12.png')) imgId = img.id;
    });

    const blankCoords = imgId.split('-');
    let otherCoords;

    switch (e.code) {
        case 'ArrowUp':
            otherCoords = [parseInt(blankCoords[0]) + 1, parseInt(blankCoords[1])];
            break;

        case 'ArrowDown':
            otherCoords = [parseInt(blankCoords[0]) - 1, parseInt(blankCoords[1])];
            break;

        case 'ArrowLeft':
            otherCoords = [parseInt(blankCoords[0]), parseInt(blankCoords[1]) + 1];
            break;

        case 'ArrowRight':
            otherCoords = [parseInt(blankCoords[0]), parseInt(blankCoords[1]) - 1];
            break;

        default:
            return;
    };

    if (otherCoords.includes(-1) || otherCoords[0] >= rows || otherCoords[1] >= columns) return;

    let blankTile = document.getElementById(`${blankCoords.join('-')}`);
    let otherTile = document.getElementById(`${otherCoords.join('-')}`);

    [blankTile.src, otherTile.src] = [otherTile.src, blankTile.src];
};

function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function shuffle() {
    const choices = [
        {code: 'ArrowUp'},
        {code: 'ArrowDown'},
        {code: 'ArrowLeft'},
        {code: 'ArrowRight'}
    ];

    for (i = 0; i < numberOfShuffes; i++) {
        await delay(25);
        swap(choices[Math.floor(Math.random() * choices.length)]);
    };
};
