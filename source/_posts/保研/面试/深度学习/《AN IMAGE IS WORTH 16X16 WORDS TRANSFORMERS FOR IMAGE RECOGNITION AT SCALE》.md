---
title: 《AN IMAGE IS WORTH 16X16 WORDS TRANSFORMERS FOR IMAGE RECOGNITION AT SCALE》
date: 2024-01-01 12:00:00
categories: [保研]
tags: [保研, 面试, 深度学习, 论文, Vit]
---



#### 基础巩固

1. patch：把一张图切成许多小方块。

2. Patch embedding 线性投影：每个 patch 先被展平，再通过一个可学习的线性层投到固定维度。

3. Token 序列：Vit将图像变成patch序列，序列中的每个元素就是一个 token。

4. Position embedding 位置编码：告诉模型每个 patch 在图像里的位置。

5. Self-attention 自注意力：让每个 token 去看别的 token。

6. Multi-head 多头注意力：不是只学一种关系，而是并行学多种关系。

7. Inductive bias 归纳偏置：模型“自带的先验假设”。

   CNN 的归纳偏置很强，常见包括：

   - **locality**：先看局部；
   - **translation equivariance**：平移后特征仍然可对应；
   - **二维邻域结构**：天然把图像当作网格。

   ViT 的归纳偏置少得多：

   - 它主要只在 patch 切分和位置编码上利用了图像结构；
   - 其余关系大多要靠数据自己学。

8. Fine-tuning 预训练后微调

9. Hybrid architecture 混合架构：先用 CNN 提特征，再把特征送进 Transformer。

#### 论文精读

当数据足够大时，ViT的简单结构和可扩展性会体现优势。

ViT 能做全局信息整合：CNN 更像逐层扩大感受野；ViT 则能在很早的层里就把远处的 patch 直接联系起来。

只要数据足够大，标准 Transformer 也能直接做高水平图像识别。

ViT：丢弃CNN，直接用原始 Transformer，把图像当序列处理。

ViT = **Vision Transformer**，核心思想用一句话概括：

> 💡 把一张图片切成一堆小块（patch），把每个小块当成 NLP 里的一个"单词"（token），然后用标准的 Transformer 编码器去处理这个"句子"。

具体流程：

1. 把图像$x∈R^{H×W×C}$切成 N 个 P×P 的patch；
2. 每个 patch 拉直成一个向量，然后通过一个可学习的线性层映射到维度 D，得到"patch embedding"；
3. 在最前面拼一个可学习的 `[class]` token（借鉴 BERT），它的输出作为整张图的表示；
4. 加上可学习的一维位置 embedding，保留位置信息
5. 交替堆叠 Multi-Head Self-Attention 和 MLP 层，共 L 层；
6. 取 `[class]` token 的最终状态，接一个分类头做预测。

**归纳偏置 = 模型在设计时"先天假定"的一些关于数据的性质。这些假定让模型在小数据上也能学得好。**



#### 笔记小结