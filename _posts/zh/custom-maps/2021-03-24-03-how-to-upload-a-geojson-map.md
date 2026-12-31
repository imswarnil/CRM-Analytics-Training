---
title: 把 GeoJSON 地图上传到图表
nav: 上传 GeoJSON 文件
description: 在图表格式面板中把 GeoJSON 文件添加为自定义地图类型，框选需要的区域，并解决缺少加号或形状没有颜色的问题。
lang: zh
section: custom-maps
number: 3
slug: how-to-upload-a-geojson-map
icon: upload
permalink: "/zh/custom-maps/how-to-upload-a-geojson-map/"
video: vE_KkxSHG7I
start: 265.8
end: 534.2
moments:
- at: 265
  label: 按邮政编码分组工资
- at: 298
  label: 打开地图格式设置
- at: 326
  label: 没有加号：检查权限
- at: 353
  label: id 必须与数据匹配
- at: 404
  label: 缩放到需要的区域
- at: 459
  label: 再看一遍步骤
questions:
- q: 自定义地图画出了形状，但上面没有任何值。您检查什么？
  a: 检查 GeoJSON 中每个 feature 是否在 "type" 旁边有 id，而不只是在 "properties" 里面，并且 id 的值与您分组所用的字段一致。
- q: 某个用户看不到添加自定义地图的按钮。为什么？
  a: 他的权限集中缺少自定义地图权限。请与能看到该按钮的用户的权限集做比较。
snippets:
- title: CRM Analytics 能匹配的形状：id 位于最外层
  lang: json
  code: |
    {
      "type": "FeatureCollection",
      "features": [
        {
          "type": "Feature",
          "id": "90012",
          "properties": { "name": "90012" },
          "geometry": {
            "type": "Polygon",
            "coordinates": [[
              [-118.25, 34.05],
              [-118.23, 34.05],
              [-118.23, 34.07],
              [-118.25, 34.07],
              [-118.25, 34.05]
            ]]
          }
        }
      ]
    }
---
您可以在透镜中做，也可以直接在仪表板上做。步骤相同。

1. 探索数据集。取工资总和，并按邮政编码分组。
2. 把图表类型改为地图。
3. 打开格式面板，进入 **Map** 部分。
4. 按地图类型旁边的加号，然后选择 GeoJSON 文件。
5. 给地图一个名称和标签。
6. 缩放到您想显示的部分，然后按 **Done**。
7. 保存透镜，或把它剪到仪表板上。

如果没有加号，说明您的权限集不包含自定义地图。

最常见的问题是地图是空的：形状显示出来了，但没有任何颜色。CRM Analytics 用分组值与每个形状的 `id` 进行比较。这个 `id` 必须位于 feature 的最外层。网上很多文件把它放在 `properties` 里面，结果什么都匹配不上，所以上传前要把它移到外层。
