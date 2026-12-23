//
// See ExitFaceTutorial.h.
//

#include "ExitFaceTutorial.h"

#include <algorithm>

ExitFaceTutorial::ExitFaceTutorial(
    Tutorial_uptr levelTutorial,
    CstMovableObject_sptr movableObject,
    bool isInEnglish
)
    : _levelTutorial(std::move(levelTutorial)),
      _movableObject(std::move(movableObject)),
      _wrongFaceMessage(isInEnglish ? Tutorial::Message{"The exit is on", "another face!"}
                                    : Tutorial::Message{"La sortie est sur", "une autre face !"}),
      _lockedMessage(isInEnglish ? Tutorial::Message{"The exit is locked.", "Find all the keys!"}
                                 : Tutorial::Message{"La sortie est ferm;e.", "Trouvez toutes les cl;s !"}),
      // The hints come after the messages of the level's own tutorial.
      _wrongFaceMessageNumberId(
          static_cast<short>(_levelTutorial != nullptr ? _levelTutorial->getMessages().size() : 0)
      ),
      _lockedMessageNumberId(static_cast<short>(_wrongFaceMessageNumberId + 1)),
      _state(State::Hidden),
      _currentMessageNumberId(_wrongFaceMessageNumberId),
      _chronometer(true) {
}

std::vector<Tutorial::Message> ExitFaceTutorial::getMessages() const {
    auto messages = _levelTutorial != nullptr ? _levelTutorial->getMessages() : std::vector<Tutorial::Message>{};
    messages.push_back(_wrongFaceMessage);
    messages.push_back(_lockedMessage);
    return messages;
}

float ExitFaceTutorial::getAnimationTime() {
    if (_state == State::Shown) {
        return _chronometer.getTime();
    }
    if (_state == State::Leaving) {
        return -std::min(1.f, _chronometer.getTime());
    }
    return _levelTutorial != nullptr ? _levelTutorial->getAnimationTime() : -1.f;
}

short ExitFaceTutorial::getCurrentMessageNumberId() const {
    if (_state != State::Hidden) {
        return _currentMessageNumberId;
    }
    return _levelTutorial != nullptr ? _levelTutorial->getCurrentMessageNumberId() : static_cast<short>(-1);
}

void ExitFaceTutorial::update() {
    if (_levelTutorial != nullptr) {
        _levelTutorial->update();
    }
    _chronometer.update(Chronometer::getTimePointMSNow());

    constexpr auto leavingDuration = 1.f;
    constexpr short noMessage = -1;
    const short wantedMessage = _movableObject->isOnExitBlockWrongFace()
                                    ? _wrongFaceMessageNumberId
                                    : (_movableObject->isOnLockedExit() ? _lockedMessageNumberId : noMessage);

    if (wantedMessage != noMessage && (_state != State::Shown || wantedMessage != _currentMessageNumberId)) {
        _state = State::Shown;
        _currentMessageNumberId = wantedMessage;
        _chronometer.reset();
    } else if (wantedMessage == noMessage && _state == State::Shown) {
        _state = State::Leaving;
        _chronometer.reset();
    } else if (_state == State::Leaving && _chronometer.getTime() > leavingDuration) {
        _state = State::Hidden;
    }
}
