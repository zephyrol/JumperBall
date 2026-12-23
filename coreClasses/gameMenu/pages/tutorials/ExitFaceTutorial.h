//
// Adds two hints on top of a level's own tutorial (which may be absent), shown while the ball stands
// on the exit block and nothing happens:
// - on a face where the exit is not: "The exit is on another face!"
// - on the exit face while keys are missing: "The exit is locked. Find all the keys!"
//

#ifndef EXITFACETUTORIAL_H
#define EXITFACETUTORIAL_H

#include "Tutorial.h"
#include "scene/MovableObject.h"
#include "system/Chronometer.h"

class ExitFaceTutorial : public Tutorial {
   public:
    explicit ExitFaceTutorial(Tutorial_uptr levelTutorial, CstMovableObject_sptr movableObject, bool isInEnglish);

    std::vector<Tutorial::Message> getMessages() const override;

    float getAnimationTime() override;

    short getCurrentMessageNumberId() const override;

    void update() override;

   private:
    enum class State { Hidden, Shown, Leaving };

    const Tutorial_uptr _levelTutorial;
    const CstMovableObject_sptr _movableObject;
    const Tutorial::Message _wrongFaceMessage;
    const Tutorial::Message _lockedMessage;
    const short _wrongFaceMessageNumberId;
    const short _lockedMessageNumberId;
    State _state;
    short _currentMessageNumberId;
    Chronometer _chronometer;
};

#endif  // EXITFACETUTORIAL_H
