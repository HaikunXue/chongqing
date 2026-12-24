# 重庆六日漫游

[打开行程地图](https://haikunxue.github.io/chongqing/) · [编辑行程和食单](https://github.com/HaikunXue/chongqing/edit/main/index.html) · [查看发布记录](https://github.com/HaikunXue/chongqing/actions)

2026年12月25日抵达，12月26日至31日游览。页面包含市内立体路线、周边自驾和铁路方案，以及适合两人的食单。

## 修改行程

在页面源文件中搜索以下关键词，保留每站最后的地图标识。

| 关键词 | 内容 |
|---|---|
| 编辑区一 | 市内行程、交通和各站说明 |
| 编辑区二 | 餐馆、招牌菜、价格和位置 |
| 编辑区三 | 周边目的地和交通时长 |
| 编辑区四 | 天气预报位置 |

点击 Commit changes 保存到 main 分支后，GitHub Actions 会自动重新发布。访客在地图上切换目的地只影响当前页面。

## 天气

2026年12月24日至31日，每天北京时间早上约6点17分更新。市内以渝中为准，周边按景区位置查询。更新失败时沿用最近保存的预报，页面打开时也会检查是否需要补取。数据来自 [Open-Meteo](https://open-meteo.com/)，按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.zh-hans) 使用。
