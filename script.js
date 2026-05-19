
    // =========================
    // PUZZLE DOS CONCEITOS
    // =========================

    const conceptPieces = document.querySelectorAll('.concept-piece');
    const conceptZones = document.querySelectorAll('.concept-zone');

    conceptPieces.forEach(piece => {

      piece.addEventListener('dragstart', e => {

        e.dataTransfer.setData(
          'conceptValue',
          piece.dataset.value
        );

        e.dataTransfer.setData(
          'conceptText',
          piece.innerText
        );

      });

    });

    conceptZones.forEach(zone => {

      zone.addEventListener('dragover', e => {

        e.preventDefault();
        zone.classList.add('hover');

      });

      zone.addEventListener('dragleave', () => {

        zone.classList.remove('hover');

      });

      zone.addEventListener('drop', e => {

        e.preventDefault();

        zone.classList.remove('hover');

        const value = e.dataTransfer.getData('conceptValue');
        const text = e.dataTransfer.getData('conceptText');

        const description = zone.innerText;

        zone.innerHTML = `
          <div>
            <strong>${text}</strong>
            <div class="concept-text">
              ${description}
            </div>
          </div>
        `;

        zone.dataset.received = value;

        checkConceptPuzzle();

      });

    });

    function checkConceptPuzzle(){

      let completed = true;

      conceptZones.forEach(zone => {

        if(zone.dataset.correct !== zone.dataset.received){

          completed = false;

        }

      });

      if(completed){

        document.getElementById('conceptSuccess').style.display = 'block';

      }

    }

    // =========================
    // PUZZLE DOS COMANDOS
    // =========================

    const commandPieces = document.querySelectorAll('.command-piece');
    const commandZones = document.querySelectorAll('.command-zone');

    commandPieces.forEach(piece => {

      piece.addEventListener('dragstart', e => {

        e.dataTransfer.setData(
          'commandValue',
          piece.dataset.value
        );

        e.dataTransfer.setData(
          'commandText',
          piece.innerText
        );

      });

    });

    commandZones.forEach(zone => {

      zone.addEventListener('dragover', e => {

        e.preventDefault();
        zone.classList.add('hover');

      });

      zone.addEventListener('dragleave', () => {

        zone.classList.remove('hover');

      });

      zone.addEventListener('drop', e => {

        e.preventDefault();

        zone.classList.remove('hover');

        const value = e.dataTransfer.getData('commandValue');
        const text = e.dataTransfer.getData('commandText');

        zone.innerHTML = `<strong>${text}</strong>`;

        zone.dataset.received = value;

        checkCommandPuzzle();

      });

    });

    function checkCommandPuzzle(){

      let completed = true;

      commandZones.forEach(zone => {

        if(zone.dataset.order !== zone.dataset.received){

          completed = false;

        }

      });

      if(completed){

        document.getElementById('commandSuccess').style.display = 'block';

      }

    }