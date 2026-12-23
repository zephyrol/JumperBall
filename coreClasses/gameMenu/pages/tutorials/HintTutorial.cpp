//
// A one-message tutorial: see HintTutorial.h.
//

#include "HintTutorial.h"

HintTutorial::HintTutorial(
    CstMovableObject_sptr movableObject,
    Tutorial::Message englishMessage,
    Tutorial::Message frenchMessage,
    bool isInEnglish,
    Dismiss dismiss,
    float appearDelay
)
    : _movableObject(std::move(movableObject)),
      _message(isInEnglish ? std::move(englishMessage) : std::move(frenchMessage)),
      _currentStep(0),
      _chronometer(true),
      _stepsConditions({
          // Step 0: nothing is displayed during the first seconds of the level.
          [this, appearDelay]() { return _chronometer.getTime() > appearDelay; },
          // Step 1: the hint is displayed until the player has done it (or has had time to read it).
          [this, dismiss]() {
              constexpr auto readingTime = 8.f;
              if (dismiss == Dismiss::OnFaceChange) {
                  return _movableObject->hasChangedAFace();
              }
              if (dismiss == Dismiss::OnJump) {
                  return _movableObject->isJumping();
              }
              return _chronometer.getTime() > readingTime;  // counted from the moment the hint appeared
          },
          // Step 2: the hint has disappeared.
          []() { return false; }
      }),
      _numberIdTable({-1, 0, 0}) {
}

std::vector<Tutorial::Message> HintTutorial::getMessages() const {
    return {_message};
}

float HintTutorial::getAnimationTime() {
    return _currentStep % 2 == 1 ? _chronometer.getTime() : -std::min(1.f, _chronometer.getTime());
}

short HintTutorial::getCurrentMessageNumberId() const {
    return _numberIdTable[_currentStep];
}

void HintTutorial::update() {
    _chronometer.update(Chronometer::getTimePointMSNow());
    if (_stepsConditions[_currentStep]()) {
        ++_currentStep;
        _chronometer.reset();
    }
}
