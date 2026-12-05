/* 픽셀 다이아몬드 아이콘 */
.pixel-icon {
    display: inline-block;
    width: 12px;
    height: 12px;
}
.icon-dia {
    background-color: #4cc9f0;
    box-shadow: 2px 0 0 #4361ee, -2px 0 0 #4895ef, 0 2px 0 #3f37c9, 0 -2px 0 #90e0ef;
}

/* 4원소 채집용 작은 픽셀 솥 */
.pixel-pot {
    width: 48px;
    height: 40px;
    background-color: #2b2d42;
    border: 3px solid #000;
    position: relative;
    margin-top: 8px;
    box-shadow: inset -4px -4px 0 #1a1b26;
}
.pixel-pot::before {
    content: '';
    position: absolute;
    top: -8px;
    left: 4px;
    right: 4px;
    height: 6px;
    border: 2px solid #000;
}
.pot-water::before { background-color: #00b4d8; }
.pot-fire::before { background-color: #ef233c; }
.pot-earth::before { background-color: #8ac926; }
.pot-air::before { background-color: #e0fbfc; }

/* 조합용 커다란 솥 & 화력 단계별 불꽃 효과 */
#big-cauldron {
    width: 68px;
    height: 54px;
    background-color: #1d1e2c;
    border: 4px solid #000;
    position: relative;
    box-shadow: inset -6px -6px 0 #11121a;
}
#big-cauldron::after {
    content: '';
    position: absolute;
    top: -8px;
    left: 6px;
    right: 6px;
    height: 6px;
    background-color: #7209b7;
    border: 2px solid #000;
}
#big-cauldron.fire-1 { box-shadow: inset -6px -6px 0 #11121a, 0 6px 0 #ffbe0b; }
#big-cauldron.fire-2 { box-shadow: inset -6px -6px 0 #11121a, 0 8px 0 #fb5607; }
#big-cauldron.fire-3 { box-shadow: inset -6px -6px 0 #11121a, 0 10px 0 #ff006e; }

/* 픽셀 의뢰인 초상화 */
.pixel-customer {
    width: 44px;
    height: 44px;
    background-color: #f2cc8f;
    border: 3px solid #000;
    box-shadow: inset 0 -12px 0 #3d405b, inset 0 8px 0 #6d597a;
}
