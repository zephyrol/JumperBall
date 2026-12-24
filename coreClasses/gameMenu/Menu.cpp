/*
 * File: Menu.cpp
 * Author: Morgenthaler S
 *
 * Created on 10 mai 2020, 15:47
 */

#include "Menu.h"

#include "gameMenu/pages/CreditsPage.h"
#include "gameMenu/pages/FailurePage.h"
#include "gameMenu/pages/LevelsPage.h"
#include "gameMenu/pages/PausePage.h"
#include "gameMenu/pages/StorePage.h"
#include "gameMenu/pages/SuccessPage.h"
#include "gameMenu/pages/TitlePage.h"
#include "gameMenu/pages/ValidationPage.h"
#include "pages/tutorials/ExitFaceTutorial.h"
#include "pages/tutorials/FacesTutorial.h"
#include "pages/tutorials/HintTutorial.h"
#include "pages/tutorials/JumpTutorial.h"
#include "pages/tutorials/KeysTutorial.h"
#include "pages/tutorials/LookDownTutorial.h"
#include "pages/tutorials/MovementTutorial.h"
#include "pages/tutorials/Tutorial.h"
#include "pages/tutorials/TutorialLevels.h"

Menu::Menu(Player_sptr player,
           Page_sptr successPage,
           Page_sptr failurePage,
           InGamePage_sptr inGamePage,
           vecPage_sptr pages,
           bool isUsingTouchScreen)
    : _isUsingTouchScreen(isUsingTouchScreen),
      _player(std::move(player)),
      _pages(std::move(pages)),
      _successPage(std::move(successPage)),
      _failurePage(std::move(failurePage)),
      _inGamePage(std::move(inGamePage)),
      _currentPage(_pages.at(0)) {}

Page_sptr Menu::currentPage() {
    return _currentPage;
}

void Menu::update(const Mouse& mouse) {
    if (_player->isAWinner()) {
        _currentPage = _successPage;
        _player->resetGameStatus();
    } else if (_player->isALoser()) {
        _currentPage = _failurePage;
        _player->resetGameStatus();
    }
    _currentPage->update(mouse);
}

void Menu::mouseClick(float mouseX, float mouseY) {
    const auto matchedPage = _currentPage->click(
        // Positions have to be centered
        mouseX - 0.5f, mouseY - 0.5f);
    if (matchedPage != nullptr) {
        _currentPage = matchedPage;
    }
}

std::shared_ptr<Menu> Menu::getJumperBallMenu(const Player_sptr& player,
                                              CstItemsContainer_sptr itemsContainer,
                                              const CstMovableObject_sptr& movableObject,
                                              const CstAboveMovingCamera_sptr& camera,
                                              float ratio,
                                              bool isUsingTouchScreen) {
    const auto titlePage = TitlePage::createInstance(player, ratio);
    const auto levelsPage = LevelsPage::createInstance(player, titlePage, ratio);
    const auto pausePage = PausePage::createInstance(player, titlePage, ratio);
    const auto inGamePage = InGamePage::createInstance(
        player, pausePage, ratio, std::move(itemsContainer),
        createTutorial(player->getCurrentLevel(), movableObject, camera, player->isUsingEnglishLanguage(),
                       isUsingTouchScreen, player->isLeftRightReversed()));
    const auto successPage = SuccessPage::createInstance(player, titlePage, ratio);
    const auto failurePage = FailurePage::createInstance(player, titlePage, ratio);
    const auto creditsPage = CreditsPage::createInstance(player, titlePage, ratio);
    const auto storePage = StorePage::createInstance(player, titlePage, ratio);

    std::array<Page_sptr, StorePage::numberOfSkins> validationPages;
    for (size_t i = 0; i < StorePage::numberOfSkins; ++i) {
        validationPages[i] = ValidationPage::createInstance(i, player, storePage, ratio);
    }

    titlePage->setLevelsPage(levelsPage);
    titlePage->setCreditsPage(creditsPage);
    titlePage->setStorePage(storePage);
    levelsPage->setInGamePage(inGamePage);
    successPage->setInGamePage(inGamePage);
    failurePage->setInGamePage(inGamePage);
    pausePage->setInGamePage(inGamePage);
    storePage->setValidationPages(validationPages);

    vecPage_sptr pages{titlePage,   levelsPage,  pausePage,   inGamePage,
                       successPage, failurePage, creditsPage, storePage};
    pages.insert(pages.end(), validationPages.begin(), validationPages.end());

    return std::make_shared<Menu>(player, successPage, failurePage, inGamePage, pages, isUsingTouchScreen);
}

bool Menu::escapeAction() {
    _player->escapeAction();
    const auto& parent = _currentPage->parent().lock();
    if (parent == nullptr) {
        return true;
    }
    _currentPage = parent;
    return false;
}

void Menu::resize(float ratio) {
    for (const auto& page : _pages) {
        page->resize(ratio);
    }
}

Tutorial_uptr Menu::createTutorial(size_t level,
                                   const CstMovableObject_sptr& movableObject,
                                   const CstAboveMovingCamera_sptr& camera,
                                   bool isUsingEnglish,
                                   bool isUsingTouchScreen,
                                   bool isLeftRightReverted) {
    const auto createLevelTutorial = [&]() -> Tutorial_uptr {
        const auto tutorialIterator = tutorialLevels.find(level);
        if (tutorialIterator == tutorialLevels.cend()) {
            return nullptr;
        }
        switch (tutorialIterator->second) {
        case TutorialKind::Movement:
            return std::unique_ptr<Tutorial>(new MovementTutorial(movableObject, isUsingEnglish,
                                                                  isUsingTouchScreen, isLeftRightReverted));
        case TutorialKind::Keys:
            return std::unique_ptr<Tutorial>(new KeysTutorial(movableObject, isUsingEnglish));
        case TutorialKind::Jump:
            return std::unique_ptr<Tutorial>(
                new JumpTutorial(movableObject, isUsingEnglish, isUsingTouchScreen));
        case TutorialKind::Faces:
            return std::unique_ptr<Tutorial>(new FacesTutorial(movableObject, isUsingEnglish));
        case TutorialKind::LookDown:
            return std::unique_ptr<Tutorial>(
                new LookDownTutorial(movableObject, camera, isUsingEnglish, isUsingTouchScreen));
        case TutorialKind::Climb:
            return std::unique_ptr<Tutorial>(new HintTutorial(
                movableObject,
                {"Walk into the block", "to climb its side!"},
                {"Avancez contre le bloc", "pour monter dessus !"},
                isUsingEnglish,
                HintTutorial::Dismiss::OnFaceChange
            ));
        case TutorialKind::SpikedEdges:
            return std::unique_ptr<Tutorial>(new HintTutorial(
                movableObject,
                {"Spikes on the sides!", "Don't go over the edge!"},
                {"Des pics sur les bords !", "Ne d;passez pas le bord !"},
                isUsingEnglish,
                HintTutorial::Dismiss::AfterDelay
            ));
        case TutorialKind::Clocks:
            return std::unique_ptr<Tutorial>(new HintTutorial(
                movableObject,
                {"Clocks give you", "30 more seconds!"},
                {"Les horloges donnent", "30 secondes de plus !"},
                isUsingEnglish,
                HintTutorial::Dismiss::AfterDelay
            ));
        case TutorialKind::HiddenKey:
            return std::unique_ptr<Tutorial>(new HintTutorial(
                movableObject,
                {"A key is hidden!", "Look around!"},
                {"Une cl; est cach;e !", "Cherchez autour !"},
                isUsingEnglish,
                HintTutorial::Dismiss::OnFaceChange
            ));
        case TutorialKind::JumpSpikes:
            return std::unique_ptr<Tutorial>(new HintTutorial(
                movableObject,
                {"Jump over the spikes!", isUsingTouchScreen ? "Tap on screen to jump!" : "Press space to jump!"},
                {"Sautez les pics !", isUsingTouchScreen ? "Tapez sur l';cran" : "Appuyez sur espace"},
                isUsingEnglish,
                HintTutorial::Dismiss::OnJump
            ));
        case TutorialKind::ClockFirst:
            return std::unique_ptr<Tutorial>(new HintTutorial(
                movableObject,
                {"Short on time?", "Take the clock first!"},
                {"Peu de temps ?", "Prenez d'abord l'horloge !"},
                isUsingEnglish,
                HintTutorial::Dismiss::AfterDelay
            ));
        case TutorialKind::ClimbColumn:
            return std::unique_ptr<Tutorial>(new HintTutorial(
                movableObject,
                {"Walk into a column", "to climb it!"},
                {"Avancez contre une colonne", "pour y monter !"},
                isUsingEnglish,
                HintTutorial::Dismiss::OnFaceChange
            ));
        case TutorialKind::Race:
            return std::unique_ptr<Tutorial>(new HintTutorial(
                movableObject,
                {"Hurry! Grab the clocks", "to gain more time!"},
                {"Vite ! Prenez les horloges", "pour gagner du temps !"},
                isUsingEnglish,
                HintTutorial::Dismiss::AfterDelay
            ));
        case TutorialKind::NoRails:
            return std::unique_ptr<Tutorial>(new HintTutorial(
                movableObject,
                {"No spikes on the edges:", "you can roll over them!"},
                {"Pas de pics sur les bords :", "vous pouvez les franchir !"},
                isUsingEnglish,
                HintTutorial::Dismiss::OnFaceChange
            ));
        case TutorialKind::IceJump:
            return std::unique_ptr<Tutorial>(new HintTutorial(
                movableObject,
                {"Ice: you can't stop.", "Jump to get off!"},
                {"Glace : impossible de freiner.", "Sautez pour en sortir !"},
                isUsingEnglish,
                HintTutorial::Dismiss::OnJump
            ));
        case TutorialKind::IceEdge:
            return std::unique_ptr<Tutorial>(new HintTutorial(
                movableObject,
                {"Ice carries you", "round the edges!"},
                {"La glace vous emporte", "autour des bords !"},
                isUsingEnglish,
                HintTutorial::Dismiss::OnFaceChange
            ));
        case TutorialKind::JumpLength:
            return std::unique_ptr<Tutorial>(new HintTutorial(
                movableObject,
                {"A jump clears one block", "or one gap. No more!"},
                {"Un saut franchit un bloc", "ou un trou. Pas plus !"},
                isUsingEnglish,
                HintTutorial::Dismiss::OnJump
            ));
        case TutorialKind::HiddenAround:
            return std::unique_ptr<Tutorial>(new HintTutorial(
                movableObject,
                {"Something is hidden!", "Look under and behind."},
                {"Quelque chose est cach; !", "Cherchez dessous et autour."},
                isUsingEnglish,
                HintTutorial::Dismiss::OnFaceChange
            ));
        case TutorialKind::LostFace:
            return std::unique_ptr<Tutorial>(new HintTutorial(
                movableObject,
                {"Lost? Roll back over", "the edge you came from."},
                {"Perdu ? Repassez le bord", "que vous venez de franchir."},
                isUsingEnglish,
                HintTutorial::Dismiss::AfterDelay
            ));
        case TutorialKind::ClimbAny:
            return std::unique_ptr<Tutorial>(new HintTutorial(
                movableObject,
                {"Walls can be climbed", "from any direction!"},
                {"Les murs se grimpent", "dans tous les sens !"},
                isUsingEnglish,
                HintTutorial::Dismiss::OnFaceChange
            ));
        case TutorialKind::StepDown:
            return std::unique_ptr<Tutorial>(new HintTutorial(
                movableObject,
                {"To go down a step,", "roll over its edge."},
                {"Pour descendre une marche,", "roulez par-dessus le bord."},
                isUsingEnglish,
                HintTutorial::Dismiss::OnFaceChange
            ));
        case TutorialKind::UpDown:
            return std::unique_ptr<Tutorial>(new HintTutorial(
                movableObject,
                {"Up one side,", "down the other!"},
                {"Montez d'un bord,", "descendez de l'autre !"},
                isUsingEnglish,
                HintTutorial::Dismiss::OnFaceChange
            ));
        case TutorialKind::Sideways:
            return std::unique_ptr<Tutorial>(new HintTutorial(
                movableObject,
                {"On a wall, turn and", "roll sideways too!"},
                {"Sur un mur, on peut", "aussi aller de travers !"},
                isUsingEnglish,
                HintTutorial::Dismiss::AfterDelay
            ));
        case TutorialKind::RoundCorner:
            return std::unique_ptr<Tutorial>(new HintTutorial(
                movableObject,
                {"Keep rolling sideways", "to go round the corner!"},
                {"Continuez de travers", "pour passer le coin !"},
                isUsingEnglish,
                HintTutorial::Dismiss::AfterDelay
            ));
        case TutorialKind::JumpDown:
            return std::unique_ptr<Tutorial>(new HintTutorial(
                movableObject,
                {"Jump off an edge to land", "on what is below!"},
                {"Sautez d'un bord pour", "atterrir plus bas !"},
                isUsingEnglish,
                HintTutorial::Dismiss::OnJump
            ));
        case TutorialKind::FallUp:
            return std::unique_ptr<Tutorial>(new HintTutorial(
                movableObject,
                {"Under a block, a jump", "makes you fall upwards!"},
                {"Sous un bloc, un saut", "fait tomber vers le haut !"},
                isUsingEnglish,
                HintTutorial::Dismiss::AfterDelay
            ));
        case TutorialKind::LookBeforeJump:
            return std::unique_ptr<Tutorial>(new HintTutorial(
                movableObject,
                {"Look down before", "you jump off!"},
                {"Regardez en bas avant", "de sauter dans le vide !"},
                isUsingEnglish,
                HintTutorial::Dismiss::OnJump
            ));
        case TutorialKind::JumpEnd:
            return std::unique_ptr<Tutorial>(new HintTutorial(
                movableObject,
                {"Jump from the very end", "of each slab!"},
                {"Sautez depuis le bout", "de chaque dalle !"},
                isUsingEnglish,
                HintTutorial::Dismiss::OnJump
            ));
        case TutorialKind::WallJump:
            return std::unique_ptr<Tutorial>(new HintTutorial(
                movableObject,
                {"On a wall too, a jump", "clears one block!"},
                {"Sur un mur aussi, un saut", "franchit un bloc !"},
                isUsingEnglish,
                HintTutorial::Dismiss::OnJump
            ));
        case TutorialKind::WallGap:
            return std::unique_ptr<Tutorial>(new HintTutorial(
                movableObject,
                {"On a wall, jump sideways", "to cross a gap!"},
                {"Sur un mur, sautez de", "travers par-dessus le vide !"},
                isUsingEnglish,
                HintTutorial::Dismiss::OnJump
            ));
        case TutorialKind::UnderJump:
            return std::unique_ptr<Tutorial>(new HintTutorial(
                movableObject,
                {"Under a block too,", "a jump clears a gap!"},
                {"Sous un bloc aussi,", "un saut franchit un trou !"},
                isUsingEnglish,
                HintTutorial::Dismiss::OnJump
            ));
        case TutorialKind::FallUpAgain:
            return std::unique_ptr<Tutorial>(new HintTutorial(
                movableObject,
                {"Jump again from below:", "you fall up once more!"},
                {"Sautez encore d'en dessous :", "vous retombez vers le haut !"},
                isUsingEnglish,
                HintTutorial::Dismiss::AfterDelay
            ));
        case TutorialKind::Fence:
            return std::unique_ptr<Tutorial>(new HintTutorial(
                movableObject,
                {"Fenced in?", "Try another face!"},
                {"Bloqu; ?", "Essayez une autre face !"},
                isUsingEnglish,
                HintTutorial::Dismiss::OnFaceChange
            ));
        case TutorialKind::CoinRush:
            return std::unique_ptr<Tutorial>(new HintTutorial(
                movableObject,
                {"No key here: grab all", "the coins, then exit!"},
                {"Pas de cl; : ramassez", "tout, puis sortez !"},
                isUsingEnglish,
                HintTutorial::Dismiss::AfterDelay
            ));
        case TutorialKind::Hurry:
            return std::unique_ptr<Tutorial>(new HintTutorial(
                movableObject,
                {"Hurry up!", ""},
                {"D;p^echez-vous !", ""},
                isUsingEnglish,
                HintTutorial::Dismiss::AfterDelay,
                0.3f
            ));
        case TutorialKind::PadTrap:
            return std::unique_ptr<Tutorial>(new HintTutorial(
                movableObject,
                {"Not every pad helps:", "jump over this one!"},
                {"Tous les tremplins n'aident", "pas : sautez celui-ci !"},
                isUsingEnglish,
                HintTutorial::Dismiss::OnJump
            ));
        case TutorialKind::PadDirection:
            return std::unique_ptr<Tutorial>(new HintTutorial(
                movableObject,
                {"A pad throws you the way", "you were going!"},
                {"Un tremplin vous lance", "dans votre direction !"},
                isUsingEnglish,
                HintTutorial::Dismiss::AfterDelay
            ));
        case TutorialKind::PadBackstop:
            return std::unique_ptr<Tutorial>(new HintTutorial(
                movableObject,
                {"A wall ahead cuts", "the flight short!"},
                {"Un mur devant raccourcit", "le vol !"},
                isUsingEnglish,
                HintTutorial::Dismiss::AfterDelay
            ));
        case TutorialKind::PadWall:
            return std::unique_ptr<Tutorial>(new HintTutorial(
                movableObject,
                {"Pads work on walls too:", "three blocks up!"},
                {"Les tremplins marchent", "aussi sur les murs !"},
                isUsingEnglish,
                HintTutorial::Dismiss::OnFaceChange
            ));
        case TutorialKind::PadOrJump:
            return std::unique_ptr<Tutorial>(new HintTutorial(
                movableObject,
                {"Pad: three blocks.", "Jump: two. Choose!"},
                {"Tremplin : trois blocs.", "Saut : deux. Choisissez !"},
                isUsingEnglish,
                HintTutorial::Dismiss::AfterDelay
            ));
        case TutorialKind::PadUnder:
            return std::unique_ptr<Tutorial>(new HintTutorial(
                movableObject,
                {"Under a block, a pad", "flings you further!"},
                {"Sous un bloc, un tremplin", "lance plus loin !"},
                isUsingEnglish,
                HintTutorial::Dismiss::AfterDelay
            ));
        case TutorialKind::PadIntro:
            return std::unique_ptr<Tutorial>(new HintTutorial(
                movableObject,
                {"Roll onto a jump pad:", "it throws you far ahead!"},
                {"Roulez sur un tremplin :", "il vous lance loin devant !"},
                isUsingEnglish,
                HintTutorial::Dismiss::AfterDelay,
                0.3f
            ));
        case TutorialKind::HiddenExit:
            return std::unique_ptr<Tutorial>(new HintTutorial(
                movableObject,
                {"The exit may be hidden", "on another face!"},
                {"La sortie peut se cacher", "sur une autre face !"},
                isUsingEnglish,
                HintTutorial::Dismiss::AfterDelay
            ));
        case TutorialKind::Brittle:
            return std::unique_ptr<Tutorial>(new HintTutorial(
                movableObject,
                {"This block will fall.", "Don't stop on it!"},
                {"Ce bloc va tomber.", "Ne restez pas dessus !"},
                isUsingEnglish,
                HintTutorial::Dismiss::AfterDelay
            ));
        case TutorialKind::WallFall:
            return std::unique_ptr<Tutorial>(new HintTutorial(
                movableObject,
                {"On a wall, a jump falls", "towards the wall. Try it!"},
                {"Sur un mur, un saut retombe", "vers le mur. Essayez !"},
                isUsingEnglish,
                HintTutorial::Dismiss::OnJump
            ));
        case TutorialKind::BrittleBridge:
            return std::unique_ptr<Tutorial>(new HintTutorial(
                movableObject,
                {"The bridge falls behind", "you. Another way back!"},
                {"Le pont tombe quand vous", "passez. Un autre retour !"},
                isUsingEnglish,
                HintTutorial::Dismiss::AfterDelay
            ));
        case TutorialKind::BrittleSkip:
            return std::unique_ptr<Tutorial>(new HintTutorial(
                movableObject,
                {"Jump out on every other", "block. Keep the rest!"},
                {"Sautez un bloc sur deux.", "Gardez les autres !"},
                isUsingEnglish,
                HintTutorial::Dismiss::AfterDelay
            ));
        case TutorialKind::BrittleLift:
            return std::unique_ptr<Tutorial>(new HintTutorial(
                movableObject,
                {"Under a brittle block,", "wait: you will fall up!"},
                {"Sous un bloc friable,", "attendez : vous montez !"},
                isUsingEnglish,
                HintTutorial::Dismiss::AfterDelay
            ));
        case TutorialKind::BrittleRide:
            return std::unique_ptr<Tutorial>(new HintTutorial(
                movableObject,
                {"Stay on a brittle block:", "it takes you down!"},
                {"Restez sur un bloc friable :", "il vous fait descendre !"},
                isUsingEnglish,
                HintTutorial::Dismiss::AfterDelay
            ));
        case TutorialKind::FireHeat:
            return std::unique_ptr<Tutorial>(new HintTutorial(
                movableObject,
                {"Fire heats the ball.", "Too hot, it bursts!"},
                {"Le feu chauffe la balle.", "Trop chaude, elle explose !"},
                isUsingEnglish,
                HintTutorial::Dismiss::AfterDelay
            ));
        case TutorialKind::FireCool:
            return std::unique_ptr<Tutorial>(new HintTutorial(
                movableObject,
                {"Off the fire, the ball", "slowly cools down."},
                {"Hors du feu, la balle", "refroidit doucement."},
                isUsingEnglish,
                HintTutorial::Dismiss::AfterDelay
            ));
        case TutorialKind::ComeDown:
            return std::unique_ptr<Tutorial>(new HintTutorial(
                movableObject,
                {"To come back down,", "roll over the top edge."},
                {"Pour redescendre,", "passez le bord du haut."},
                isUsingEnglish,
                HintTutorial::Dismiss::OnFaceChange
            ));
        default:
            return nullptr;
    }
    };

    auto levelTutorial = createLevelTutorial();
    const bool isInHintRange = level >= exitFaceHintFirstLevel && level <= exitFaceHintLastLevel;
    const bool hasExitHints = (isInHintRange && exitFaceHintExcludedLevels.count(level) == 0) ||
                         exitFaceHintExtraLevels.count(level) > 0;
    if (!hasExitHints) {
        return levelTutorial;
    }
    // On these levels, also tell the player when the ball stands on a wrong face of the exit block.
    return std::unique_ptr<Tutorial>(
        new ExitFaceTutorial(std::move(levelTutorial), movableObject, isUsingEnglish)
    );
}

void Menu::setBackgroundMap(CstItemsContainer_sptr itemsContainer,
                            const CstMovableObject_sptr& movableObject,
                            const CstAboveMovingCamera_sptr& camera) {
    _inGamePage->setItemsContainer(std::move(itemsContainer));
    _inGamePage->setTutorial(createTutorial(_player->getCurrentLevel(), movableObject, camera,
                                            _player->isUsingEnglishLanguage(), _isUsingTouchScreen,
                                            _player->isLeftRightReversed()));
}
