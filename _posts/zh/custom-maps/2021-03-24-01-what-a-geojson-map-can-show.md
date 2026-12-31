---
title: GeoJSON 地图能显示什么
nav: 能画哪些地图
description: GeoJSON 文件能把您自己的形状加到 CRM Analytics 地图图表中：销售区域、楼层平面图，甚至体育场座位，并可筛选其他图表。
lang: zh
section: custom-maps
number: 1
slug: what-a-geojson-map-can-show
icon: map
permalink: "/zh/custom-maps/what-a-geojson-map-can-show/"
video: vE_KkxSHG7I
start: 13.1
end: 135.6
moments:
- at: 13
  label: 一座城市和它的建筑
- at: 39
  label: 可点击的体育场分区
- at: 69
  label: GeoJSON 文件从哪里来
- at: 97
  label: 把图片变成 GeoJSON
questions:
- q: 什么是 GeoJSON 文件？仪表板为什么会需要它？
  a: 它是一个 JSON 文本文件，用坐标描述形状。当内置地图里没有您的区域时就需要它，例如销售辖区、邮政编码区域或建筑楼层。
- q: 自定义地图能筛选仪表板上的其他图表吗？
  a: 能。它就是普通的地图图表，点击某个形状可以筛选参与分面联动的图表。
links:
- title: Salesforce Developers Blog：制作自定义地图
  url: https://developer.salesforce.com/blogs/2016/08/art-possible-building-custom-maps-wave
- title: geojson.io：绘制并检查 GeoJSON 文件
  url: https://geojson.io/
---
CRM Analytics 自带国家和部分地区的现成地图。如果您的区域不在列表中，可以用 GeoJSON 文件带入自己的形状。

GeoJSON 是一种文本格式，用一组组点来描述形状。这些形状不一定是土地。这里的例子是城市里的建筑和体育场的分区。凡是能画成闭合形状的东西，都可以变成地图。

自定义地图和其他图表一样。点击体育场的一个分区，旁边的图表就会按这个分区筛选。

网上有很多免费的国家、地区和邮政编码文件。如果是办公楼层这样的私有平面图，您需要在绘图工具中描摹图片再导出。这是另一项技能，练习一两天很正常。

在花这些时间之前，先问问位置信息对读者是否真有帮助。如果没人问“在哪里”，条形图更容易看懂。
