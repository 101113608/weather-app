export function createLoadingComponent() {
  const component = createLoadingDiv();
  const timerDisplay = component.querySelector(".timer");
  let container = null;

  const render = (containerSelector) => {
    container = containerSelector instanceof Node ? containerSelector : document.querySelector(`${containerSelector}`);

    if (!containerSelector) {
      throw new Error("LoaderComponent Error: Unable to retrieve container");
    }

    container.append(component);
    return;
  }

  const remove = () => {
    if (container.contains(component)) {
      container.removeChild(component);
    }
    return;
  }

  const createTimer = () => {
    let minute = 0;
    let second = 0;

    let minuteStr = `00`;
    let secondStr = `00`;
    let counting = false;


    const count = () => {
      if (counting) {
        second++;

        if (second > 59) {
          second = 0;
          minute++;
          secondStr = '0' + second;
        } else if (second < 10) {
          secondStr = '0' + second;
        } else {
          secondStr = second;
        }

        if (minute < 10) {
          minuteStr = '0' + minute;
        } else {
          minuteStr = minute;
        }

        timerDisplay.textContent = `Process time: ${minuteStr}:${secondStr}`;

        setTimeout(count, 1000);
      }
    };

    const reset = () => {
      minute = 0;
      second = 0;

      minuteStr = `00`;
      secondStr = `00`;
      counting = false;
      timerDisplay.textContent = `Process time: ${minuteStr}:${secondStr}`;
    }

    const start = () => {
      counting = true;
      count();
    };

    const stop = () => {
      counting = false;
    };

    return {
      start,
      stop,
      reset
    }
  }

  const startTimer = () => timer.start();
  const stopTimer = () => timer.stop();
  const resetTimer = () => timer.reset();

  const timer = createTimer();

  return {
    render,
    remove,
    startTimer,
    stopTimer,
    resetTimer,
  }
}

function createLoadingDiv() {
  const div = document.createElement("div");
  div.classList.add("loading-overlay");

  const loader = createLoader();
  const timer = createTimerContainer();

  div.append(loader, timer);
  return div;
}

function createLoader() {
  const loader = document.createElement("div");

  loader.classList.add("loader");
  loader.append(createCircle(), createCircle(), createCircle());

  return loader;
}

function createCircle() {
  const circle = document.createElement("div");
  const dot = document.createElement("div");
  const outline = document.createElement("div");

  circle.classList.add("circle");
  dot.classList.add("dot");
  outline.classList.add("outline");

  circle.append(dot, outline);

  return circle;
}

function createTimerContainer() {
  const p = document.createElement("p");

  p.classList.add("timer");
  p.textContent = `Process time: 00:00`;

  return p;
};


