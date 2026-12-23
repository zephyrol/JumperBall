//
// Created by S.Morgenthaler on 11/09/22.
//

#include "LevelsPage.h"
#include "gameMenu/nodes/ScreenNode.h"
#include "gameMenu/nodes/CenteredNode.h"
#include "gameMenu/nodes/ScaledNode.h"
#include "gameMenu/nodes/UpNode.h"
#include "gameMenu/nodes/VerticalNode.h"
#include "gameMenu/nodes/DownNode.h"
#include "gameMenu/nodes/LeftNode.h"
#include "gameMenu/nodes/RightNode.h"

LevelsPage::LevelsPage(
    Player_sptr &&player,
    Node_sptr &&levelsTitle,
    std::vector<Node_sptr> &&levels,
    Label_sptr &&backgroundLabel,
    std::shared_ptr<ArrowLabel> arrowLabel,
    const Page_sptr &parent
) : ScrollablePage(
    std::move(player),
    computePageHeight(levels)
),
    _parent(parent),
    _levelsTitle(std::move(levelsTitle)),
    _heightThreshold(computeHeightThreshold()),
    _levels(std::move(levels)),
    _backgroundLabel(std::move(backgroundLabel)),
    _arrowLabel(std::move(arrowLabel)),
    _inGamePage(nullptr),
    _nodesToTestIntersection(createNodesToTestIntersection()){
}

LevelsPage_sptr LevelsPage::createInstance(
    Player_sptr player,
    const Page_sptr &parent,
    float ratio
) {
    const auto levelsPageNode = getCommonNode(ratio);
    auto levelsNode = createLevelsNodes(levelsPageNode);
    const auto headerNode = createHeaderNode(levelsPageNode);
    auto levelsTitleNode = createLevelsTitleNode(headerNode);
    auto arrowLabel = createLevelsArrowLabel(createArrowNode(headerNode));

    return std::make_shared<LevelsPage>(
        std::move(player),
        std::move(levelsTitleNode),
        std::move(levelsNode),
        createLevelsBackgroundLabel(levelsPageNode),
        arrowLabel,
        parent
    );
}

float LevelsPage::computePageHeight(const vecNode_sptr &levels) {
    // The original page was 3.2 screens high for 40 rows (120 levels).
    // Beyond that, add exactly the distance between the 40th row and the last one.
    constexpr auto originalHeight = 3.2f;
    constexpr size_t originalLastRowIndex = 117;
    const size_t lastRowIndex = ((Player::maxLevel - 1) / 3) * 3;
    if (lastRowIndex <= originalLastRowIndex || lastRowIndex >= levels.size()) {
        return originalHeight;
    }
    return originalHeight + (levels[originalLastRowIndex]->positionY() - levels[lastRowIndex]->positionY());
}

Label_sptr LevelsPage::createLevelsBackgroundLabel(Node_sptr node) {
    return std::make_shared<Label>(std::move(node), JBTypes::Color::White, backgroundLabelId);
}

Node_sptr LevelsPage::createHeaderNode(const Node_sptr &commonNode) {
    return std::make_shared<UpNode>(commonNode, 4.f);
}

vecNode_sptr LevelsPage::createLevelsNodes(const Node_sptr &commonNode) {
    vecNode_sptr levelsNodes;
    const auto levelsMainNode = std::make_shared<DownNode>(commonNode, 9.f / 18.f);
    // Rows keep the spacing they had with the original 120 levels, whatever the number of levels.
    constexpr auto numberOfLevelsFloat = 120.f;
    constexpr auto positionFactor = 4.f;
    for (size_t i = 0; i < Player::maxLevel; i += 3) {
        const auto positionY = static_cast<float>(i) / numberOfLevelsFloat;
        const auto levelNumber = i + 1;
        // Rows of four-digit numbers are a bit less tall, so that the three numbers keep the same gaps
        // and the same digit proportions as the three-digit ones.
        const auto needsFourDigits = levelNumber >= 1000;
        constexpr auto mainNodeRatio = 9.f / 18.f;
        constexpr auto defaultRowRatio = 5.f;
        const auto rowRatio = needsFourDigits ? 6.3f : defaultRowRatio;
        // A vertical node is placed according to its own height: convert the position so that a less tall
        // row stays centered exactly where a default row would be.
        const auto defaultRowHeight = mainNodeRatio / defaultRowRatio;
        const auto rowHeight = mainNodeRatio / rowRatio;
        const auto defaultRowPosition = 1.f - positionY * positionFactor;
        const auto rowPosition = (
            defaultRowHeight / 2.f + defaultRowPosition * (1.f - defaultRowHeight) - rowHeight / 2.f
        ) / (1.f - rowHeight);
        const auto verticalNode = std::make_shared<VerticalNode>(
            levelsMainNode,
            rowRatio,
            rowPosition
        );

        // Wider nodes when the numbers of the row have more digits.
        const auto nodeRatio = needsFourDigits ? 1.73f : (levelNumber >= 100 ? 1.3f : 1.f);

        auto leftLevel = LevelsPage::createLevelNode<LeftNode>(verticalNode, nodeRatio);
        levelsNodes.push_back(std::move(leftLevel));

        auto middleLevel = LevelsPage::createLevelNode<CenteredNode>(verticalNode, nodeRatio);
        levelsNodes.push_back(std::move(middleLevel));

        auto rightLevel = LevelsPage::createLevelNode<RightNode>(verticalNode, nodeRatio);
        levelsNodes.push_back(std::move(rightLevel));
    }

    return levelsNodes;
}

void LevelsPage::resize(float ratio) {
    const auto levelsPageNode = getCommonNode(ratio);
    auto levelsNode = createLevelsNodes(levelsPageNode);
    const auto headerNode = createHeaderNode(levelsPageNode);
    auto levelsTitleNode = createLevelsTitleNode(headerNode);
    auto arrowLabel = createLevelsArrowLabel(
        createArrowNode(headerNode)
    );
    _levelsTitle = std::move(levelsTitleNode);
    _heightThreshold = computeHeightThreshold();
    _levels = std::move(levelsNode);
    _arrowLabel = std::move(arrowLabel);
    _backgroundLabel = createLevelsBackgroundLabel(levelsPageNode);
    _nodesToTestIntersection = createNodesToTestIntersection();
}

Node_sptr LevelsPage::getCommonNode(float ratio) {
    const auto screenNode = std::make_shared<ScreenNode>(ratio);
    const auto resizedScreenNode = std::make_shared<ScaledNode>(screenNode, 0.95f);
    const auto levelsPageNode = std::make_shared<CenteredNode>(
        resizedScreenNode,
        9.f / 22.f
    );
    return levelsPageNode;
}


Page_sptr LevelsPage::click(float mouseX, float mouseY) {

    if (_arrowLabel->getNode()->intersect(mouseX, mouseY, arrowTouchThreshold)) {
        _player->addValidationSound();
        return _parent.lock();
    }

    const auto nearest = Node::getNearest(_nodesToTestIntersection, mouseX, mouseY - getOffsetY());
    for (size_t i = 0; i < Player::maxLevel; ++i) {
        if (nearest == _levels[i]) {
            const auto levelNumber = i + 1;
            if (levelNumber > _player->levelProgression()) {
                return nullptr;
            }
            _player->setCurrentLevel(levelNumber);
            return _inGamePage;
        }
    }
    return nullptr;
}


vecNode_sptr LevelsPage::createNodesToTestIntersection() const {
    std::vector<Node_sptr> nodesToTest{};
    for (const auto& level: _levels) {
        nodesToTest.emplace_back(level);
    }
    return nodesToTest;
}

void LevelsPage::update(const Mouse &mouse) {
    ScrollablePage::update(mouse);

    if (!mouse.isPressed()) {
        _currentSelectedLabel = 0;
        return;
    }

    // Positions have to be centered
    const auto mouseX = mouse.currentXCoord() - 0.5f;
    const auto mouseY = mouse.currentYCoord() - 0.5f;

    if (_arrowLabel->getNode()->intersect(mouseX, mouseY, arrowTouchThreshold)) {
        _currentSelectedLabel = LevelsPage::arrowLabelId;
        return;
    }

    const auto nearest = Node::getNearest(_nodesToTestIntersection, mouseX, mouseY - getOffsetY());

    for (size_t i = 0; i < Player::maxLevel; ++i) {
        if (nearest == _levels[i]) {
            const auto levelNumber = i + 1;
            if (levelNumber <= _player->levelProgression()) {
                _currentSelectedLabel = static_cast<int>(levelNumber);
            }
        }
    }
}

vecCstLabel_sptr LevelsPage::labels() const {
    return {_arrowLabel, _backgroundLabel};
}

Node_sptr LevelsPage::createLevelsTitleNode(const Node_sptr &headerNode) {
    return std::make_shared<RightNode>(headerNode, 2.5f);
}

Node_sptr LevelsPage::createArrowNode(const Node_sptr &headerNode) {
    return std::make_shared<DownNode>(headerNode, 4.f);
}

Page_wptr LevelsPage::parent() {
    return _parent;
}

void LevelsPage::setInGamePage(Page_sptr inGamePage) {
    _inGamePage = std::move(inGamePage);
}

vecCstTextNode_uptr LevelsPage::genTextNodes() const {
    decltype(genTextNodes()) textNodes;

    for (size_t i = 0; i < Player::maxLevel; ++i) {
        const auto levelNumber = static_cast<int> (i) + 1;
        textNodes.emplace_back(new TextNode(
            _levels[i],
            (levelNumber < 10 ? "0" : "") + std::to_string(levelNumber),
            static_cast<short>(levelNumber)
        ));
    }

    constexpr int levelsTitleLabelId = -2;
    textNodes.emplace_back(new TextNode(
        _levelsTitle,
        _player->isUsingEnglishLanguage() ? "Levels" : "Niveaux",
        levelsTitleLabelId
    ));
    return textNodes;
}

std::string LevelsPage::getVertexShaderName() const {
    return "levelsPageVs.vs";
}

std::vector<std::string> LevelsPage::shaderDefines() const {
    return {"TEST_ALPHA_TEXTURE", "TRANSPARENT_BACKGROUND"};
}

Displayable::DynamicNames LevelsPage::getDynamicIntNames() const {
    auto dynamicIntNames = Page::getDynamicIntNames();
    dynamicIntNames.emplace_back("levelProgression");
    return dynamicIntNames;
}

Displayable::DynamicValues<int> LevelsPage::getDynamicIntValues() const {
    auto dynamicIntValues = Page::getDynamicIntValues();
    dynamicIntValues.emplace_back(static_cast<int>(_player->levelProgression()));
    return dynamicIntValues;
}

const int LevelsPage::arrowLabelId = -1;

std::vector<std::pair<std::string, float>> LevelsPage::getVertexShaderConstants() const {
    return {{
                "heightThreshold",
                // Convert to OpenGL format
                _heightThreshold * 2.f
            }};
}

float LevelsPage::computeHeightThreshold() const {
    return (_levelsTitle->positionY() - _levelsTitle->height() * 0.5f);
}

std::shared_ptr<ArrowLabel> LevelsPage::createLevelsArrowLabel(const Node_sptr &headerNode) {
    return createArrowLabel(headerNode, LevelsPage::arrowLabelId, false, 1.1f);
}
