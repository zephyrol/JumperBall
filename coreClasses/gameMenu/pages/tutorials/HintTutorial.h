//
// A one-message tutorial: the hint appears shortly after the level starts and goes away
// once the player has done what it describes (or after a delay).
//

#ifndef HINTTUTORIAL_H
#define HINTTUTORIAL_H

#include <functional>

#include "Tutorial.h"
#include "scene/MovableObject.h"
#include "system/Chronometer.h"

class HintTutorial : public Tutorial {
   public:
    enum class Dismiss { OnFaceChange, OnJump, AfterDelay };

    explicit HintTutorial(
        CstMovableObject_sptr movableObject,
        Tutorial::Message englishMessage,
        Tutorial::Message frenchMessage,
        bool isInEnglish,
        Dismiss dismiss,
        float appearDelay = 2.f
    );

    std::vector<Tutorial::Message> getMessages() const override;

    float getAnimationTime() override;

    short getCurrentMessageNumberId() const override;

    void update() override;

   private:
    const CstMovableObject_sptr _movableObject;
    const Tutorial::Message _message;
    size_t _currentStep;
    Chronometer _chronometer;
    const std::vector<std::function<bool()>> _stepsConditions;
    const std::vector<short> _numberIdTable;
};

#endif  // HINTTUTORIAL_H
