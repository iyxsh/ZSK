# -*- coding: utf-8 -*-
"""
原典数据集 · 汇总入口
每部文献为一个 dict，字段见 t01_preqin_han.py 顶部说明。
新增文献：在下面 import 并把 dict 追加进 WORKS 即可，顺序即呈现顺序。
"""
from .t01_preqin_han import ZHOU_BI, JIU_ZHANG
from .t02_weijin import SUN_ZI, ZHANG_QIUJIAN, HAI_DAO, LIU_HUI, ZU_CHONGZHI
from .t03_tang_song import JI_GU, SHU_SHU, CE_YUAN, SI_YUAN, MENG_XI, YANG_HUI
from .t04_mingqing import SUAN_FA, JI_HE_YUAN_BEN

VERSION_NOTE = (
    "以《算经十书》（钱宝琮校点，中华书局）与文渊阁《四库全书》本为底本，"
    "参维基文库影印四部丛刊本（上海涵芬楼、微波榭刊本）互校。"
    "异体字依底本保留，不改今体；底本明显讹字在段末注明。"
    "白话译文与数学解读为本库所加，非原书文字。"
)

WORKS = [
    ZHOU_BI,
    JIU_ZHANG,
    SUN_ZI,
    ZHANG_QIUJIAN,
    HAI_DAO,
    LIU_HUI,
    ZU_CHONGZHI,
    JI_GU,
    SHU_SHU,
    CE_YUAN,
    SI_YUAN,
    MENG_XI,
    YANG_HUI,
    SUAN_FA,
    JI_HE_YUAN_BEN,
]
