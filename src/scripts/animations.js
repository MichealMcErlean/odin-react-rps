import { forwardRef } from "react";

export function animatePlayerMove(elementToMove, start, end) {

  const startRect = start.getBoundingClientRect();
  const endRect = end.getBoundingClientRect();

  const deltaX = endRect.left - startRect.left;
  const deltaY = endRect.top - startRect.top;

  const animationKeyFrames =  [
    { transform: `translate(0px, 0px)`},
    { transform: `translate(${deltaX}px, ${deltaY}px)`}
  ];

  const moveOptions = {
    duration: 500,
    easing: 'ease-in-out',
    fill: 'forwards'
  }

  const moveAnimation = elementToMove.animate(animationKeyFrames, moveOptions);

  moveAnimation.onfinish = () => {
    setTimeout(() => {
      const returnKeyFrames = [
        { transform: `translate(${deltaX}px, ${deltaY}px)` },
        { transform: `translate(0px, 0px)` }
      ];
      const returnOptions = {
        duration: 500,
        easing: 'ease-in-out',
        fill: 'forwards',
      };

      elementToMove.animate(returnKeyFrames, returnOptions)
    }, 1000)
  }
}