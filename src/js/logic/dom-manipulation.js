function removeChildElements(parent) {
  if (!(parent instanceof HTMLElement)) {
    throw new Error(
      "removeChildElements Error: Object is not instance of HTMLElement",
    );
  }

  const childElements = Array.from(parent.children);

  childElements.forEach((element) => {
    element.remove();
  });
}

export { removeChildElements };
