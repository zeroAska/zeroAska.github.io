---
layout: page
title: Generalized-CVO
description: 基于 RKHS 与二阶黎曼优化的快速、无对应关系的点云配准
img: assets/img/gcvo/kitti_00_gcvo_2nd_order.png
importance: 1
category: work
lang: zh
permalink: /zh/projects/gcvo/
alt_lang_url: /projects/gcvo/
---

CVPR 2026 Highlight

作者：Ray Zhang, Marcus Greiff, Thomas Lew, John Subosits

链接：
<a href="https://arxiv.org/abs/2606.10019">论文</a> |
<a href="https://github.com/ToyotaResearchInstitute/gcvo">代码</a> |
<a href="https://www.youtube.com/watch?v=D7dJ3j6qx7g">演示视频</a>

Generalized-CVO 通过在再生核希尔伯特空间（RKHS）中最大化点云与各向异性核的内积，估计点云之间的 SE(3) 刚体变换。该方法无需显式对应关系，并将几何特征与外观特征结合起来，在 SE(3) 流形上进行二阶黎曼优化。

说明：原项目网站 `sites.google.com/tri.global/gcvo` 已不再维护；本页面现在作为项目主页。

<div class="row">
        {% include figure.html path="assets/img/gcvo/gcvo_teaser.png" alt="overview" title="overview" class="img-fluid rounded z-depth-1" %}
</div>
<div class="caption">
      RKHS 中无对应关系的建模方式，以及二阶黎曼求解器概述。
</div>

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.html path="assets/img/gcvo/kitti_00_gcvo_2nd_order.png" alt="KITTI sequence 00 GCVO second-order trajectory compared with ground truth" title="KITTI seq 00 GCVO 2nd-order trajectory" class="img-fluid rounded z-depth-1" %}
    </div>
    <div class="col-sm mt-3 mt-md-0">
        {% include figure.html path="assets/img/gcvo/eth3d_table_3_gcvo_2nd_order.png" alt="ETH3D table_3 GCVO second-order tracking result" title="ETH3D table_3 GCVO 2nd-order tracking" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    GCVO 仓库中的逐帧配准示例：KITTI Seq 00 的 LiDAR 里程计与 ETH3D table_3 的 RGB-D 跟踪，均未使用局部建图或回环检测。
</div>

<div class="embed-responsive embed-responsive-16by9 mt-3 mb-3">
  <iframe class="embed-responsive-item" src="https://www.youtube.com/embed/D7dJ3j6qx7g" title="Generalized-CVO demo video" allowfullscreen></iframe>
</div>
<div class="caption">
    使用预建 LiDAR 地图的 G-CVO 在自动驾驶汽车上进行 LiDAR 定位的演示。
</div>
