import { useState, useMemo } from "react";
import {
  LineChart, Line, BarChart, Bar, AreaChart, Area, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  ComposedChart, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  ReferenceLine
} from "recharts";

const DATA = {"years":["2018/19","2019/20","2020/21","2021/22","2022/23","2023/24","2024/25"],"regions":["Africa","Asia","Australasia","European Union","Middle East","North America","Other Europe","South America"],"region_year_data":[{"year":"2018/19","Africa":29360,"Asia":228265,"Australasia":2915,"European Union":146725,"Middle East":31375,"North America":32785,"Other Europe":19455,"South America":5440,"Total":496320},{"year":"2019/20","Africa":32970,"Asia":279585,"Australasia":2815,"European Union":147950,"Middle East":33325,"North America":32685,"Other Europe":19635,"South America":5410,"Total":554375},{"year":"2020/21","Africa":42465,"Asia":311505,"Australasia":2605,"European Union":152930,"Middle East":35795,"North America":30670,"Other Europe":19445,"South America":4775,"Total":600190},{"year":"2021/22","Africa":67105,"Asia":387200,"Australasia":2655,"European Union":120145,"Middle East":37635,"North America":35270,"Other Europe":20000,"South America":5190,"Total":675200},{"year":"2022/23","Africa":97830,"Asia":463845,"Australasia":2845,"European Union":95505,"Middle East":38700,"North America":34665,"Other Europe":20380,"South America":5095,"Total":758865},{"year":"2023/24","Africa":84365,"Asia":465725,"Australasia":2995,"European Union":75350,"Middle East":39920,"North America":35625,"Other Europe":20985,"South America":4890,"Total":729855},{"year":"2024/25","Africa":65005,"Asia":450980,"Australasia":3040,"European Union":63600,"Middle East":40020,"North America":36750,"Other Europe":21130,"South America":5035,"Total":685560}],"country_year_data":[{"year":"2018/19","India":27540,"China":121145,"Nigeria":10795,"Pakistan":6565,"Nepal":595,"United States":20615,"Hong Kong (Special Administrative Region of China)":16375,"Bangladesh":2660,"Italy":14570,"Malaysia":14125,"France":14090,"Germany":13760,"Romania":9870,"Spain":10670,"Poland":8620,"Greece":10050,"Ireland":9730,"Saudi Arabia":8180,"United Arab Emirates":5355,"Cyprus (European Union)":8815,"Portugal":6150,"Canada":6615,"Sri Lanka":1200,"Turkey":3730,"Kuwait":4730,"Singapore":6835,"Thailand":6390,"Bulgaria":6125,"Korea (South)":5630,"Ghana":1815},{"year":"2019/20","India":54530,"China":142140,"Nigeria":12865,"Pakistan":7825,"Nepal":1270,"United States":20725,"Hong Kong (Special Administrative Region of China)":16380,"Bangladesh":3215,"Italy":14630,"Malaysia":13495,"France":14030,"Germany":12890,"Romania":10835,"Spain":11285,"Poland":9335,"Greece":9800,"Ireland":9140,"Saudi Arabia":8520,"United Arab Emirates":6015,"Cyprus (European Union)":8490,"Portugal":7195,"Canada":6790,"Sri Lanka":1275,"Turkey":4105,"Kuwait":5455,"Singapore":6830,"Thailand":6740,"Bulgaria":5965,"Korea (South)":5780,"Ghana":2240},{"year":"2020/21","India":82200,"China":143825,"Nigeria":20865,"Pakistan":12970,"Nepal":2050,"United States":19210,"Hong Kong (Special Administrative Region of China)":16660,"Bangladesh":6665,"Italy":14615,"Malaysia":11510,"France":14090,"Germany":12250,"Romania":12860,"Spain":12295,"Poland":10755,"Greece":9555,"Ireland":9740,"Saudi Arabia":8825,"United Arab Emirates":7070,"Cyprus (European Union)":8135,"Portugal":8470,"Canada":6780,"Sri Lanka":1800,"Turkey":4135,"Kuwait":6205,"Singapore":6580,"Thailand":4485,"Bulgaria":5770,"Korea (South)":4850,"Ghana":2630},{"year":"2021/22","India":124520,"China":151700,"Nigeria":43520,"Pakistan":23050,"Nepal":4855,"United States":22980,"Hong Kong (Special Administrative Region of China)":17605,"Bangladesh":12700,"Italy":11325,"Malaysia":12130,"France":11870,"Germany":9915,"Romania":8915,"Spain":10330,"Poland":7910,"Greece":7100,"Ireland":9840,"Saudi Arabia":8745,"United Arab Emirates":8080,"Cyprus (European Union)":6170,"Portugal":6170,"Canada":7480,"Sri Lanka":4090,"Turkey":4985,"Kuwait":6630,"Singapore":6210,"Thailand":5405,"Bulgaria":4005,"Korea (South)":5075,"Ghana":3755},{"year":"2022/23","India":173190,"China":154260,"Nigeria":72355,"Pakistan":34695,"Nepal":7720,"United States":22540,"Hong Kong (Special Administrative Region of China)":17905,"Bangladesh":14945,"Italy":9220,"Malaysia":13005,"France":10305,"Germany":8240,"Romania":6020,"Spain":8730,"Poland":5710,"Greece":5455,"Ireland":9410,"Saudi Arabia":9045,"United Arab Emirates":8350,"Cyprus (European Union)":4765,"Portugal":4370,"Canada":7445,"Sri Lanka":7600,"Turkey":5455,"Kuwait":6400,"Singapore":6235,"Thailand":6205,"Bulgaria":2585,"Korea (South)":5300,"Ghana":4860},{"year":"2023/24","India":165445,"China":149670,"Nigeria":57450,"Pakistan":45685,"Nepal":12710,"United States":22955,"Hong Kong (Special Administrative Region of China)":17230,"Bangladesh":12255,"Italy":7150,"Malaysia":12755,"France":8665,"Germany":7095,"Romania":4115,"Spain":7105,"Poland":3660,"Greece":4145,"Ireland":9670,"Saudi Arabia":9675,"United Arab Emirates":8405,"Cyprus (European Union)":3695,"Portugal":2890,"Canada":7835,"Sri Lanka":7245,"Turkey":6550,"Kuwait":6635,"Singapore":6490,"Thailand":6175,"Bulgaria":1550,"Korea (South)":5235,"Ghana":5760},{"year":"2024/25","India":146480,"China":143200,"Nigeria":38040,"Pakistan":48335,"Nepal":24435,"United States":23565,"Hong Kong (Special Administrative Region of China)":15755,"Bangladesh":11530,"Italy":6010,"Malaysia":11800,"France":7840,"Germany":6780,"Romania":2435,"Spain":6100,"Poland":2390,"Greece":3385,"Ireland":9800,"Saudi Arabia":9735,"United Arab Emirates":8875,"Cyprus (European Union)":3170,"Portugal":2050,"Canada":8105,"Sri Lanka":6145,"Turkey":7370,"Kuwait":7285,"Singapore":6815,"Thailand":5895,"Bulgaria":960,"Korea (South)":5150,"Ghana":5115}],"top30_countries":["India","China","Nigeria","Pakistan","Nepal","United States","Hong Kong (Special Administrative Region of China)","Bangladesh","Italy","Malaysia","France","Germany","Romania","Spain","Poland","Greece","Ireland","Saudi Arabia","United Arab Emirates","Cyprus (European Union)","Portugal","Canada","Sri Lanka","Turkey","Kuwait","Singapore","Thailand","Bulgaria","Korea (South)","Ghana"],"country_regions":{"India":"Asia","China":"Asia","Nigeria":"Africa","Pakistan":"Asia","Nepal":"Asia","United States":"North America","Hong Kong (Special Administrative Region of China)":"Asia","Bangladesh":"Asia","Italy":"European Union","Malaysia":"Asia","France":"European Union","Germany":"European Union","Romania":"European Union","Spain":"European Union","Poland":"European Union","Greece":"European Union","Ireland":"European Union","Saudi Arabia":"Middle East","United Arab Emirates":"Middle East","Cyprus (European Union)":"European Union","Portugal":"European Union","Canada":"North America","Sri Lanka":"Asia","Turkey":"Other Europe","Kuwait":"Middle East","Singapore":"Asia","Thailand":"Asia","Bulgaria":"European Union","Korea (South)":"Asia","Ghana":"Africa"},"top_providers":["University College London","BPP University","University of Hertfordshire","The University of Manchester","The University of Edinburgh","King's College London","The University of Glasgow","Coventry University","The University of East London","The University of Birmingham","University of the Arts, London","Imperial College of Science, Technology and Medicine","The University of Bristol","The University of Leeds","Ulster University","The University of Greenwich","The University of Oxford","The University of Warwick","The University of Southampton","University of the West of England, Bristol"],"provider_year_data":[{"year":"2018/19","provider":"University College London","total":19580,"Africa":440,"Asia":10535,"Australasia":145,"European Union":5060,"Middle East":685,"North America":1490,"Other Europe":805,"South America":420},{"year":"2018/19","provider":"BPP University","total":2840,"Africa":290,"Asia":1840,"Australasia":15,"European Union":365,"Middle East":75,"North America":120,"Other Europe":100,"South America":35},{"year":"2018/19","provider":"University of Hertfordshire","total":4550,"Africa":695,"Asia":2520,"Australasia":10,"European Union":850,"Middle East":235,"North America":105,"Other Europe":110,"South America":20},{"year":"2018/19","provider":"The University of Manchester","total":14440,"Africa":575,"Asia":8590,"Australasia":20,"European Union":2980,"Middle East":1135,"North America":410,"Other Europe":405,"South America":325},{"year":"2018/19","provider":"The University of Edinburgh","total":13185,"Africa":495,"Asia":5525,"Australasia":115,"European Union":3805,"Middle East":345,"North America":2005,"Other Europe":680,"South America":220},{"year":"2018/19","provider":"King's College London","total":12385,"Africa":280,"Asia":5390,"Australasia":65,"European Union":4230,"Middle East":580,"North America":860,"Other Europe":800,"South America":175},{"year":"2018/19","provider":"The University of Glasgow","total":9685,"Africa":280,"Asia":4570,"Australasia":25,"European Union":3135,"Middle East":455,"North America":900,"Other Europe":225,"South America":100},{"year":"2018/19","provider":"Coventry University","total":12000,"Africa":1185,"Asia":6085,"Australasia":10,"European Union":3680,"Middle East":720,"North America":90,"Other Europe":195,"South America":30},{"year":"2018/19","provider":"The University of East London","total":1875,"Africa":170,"Asia":805,"Australasia":10,"European Union":495,"Middle East":80,"North America":230,"Other Europe":75,"South America":5},{"year":"2018/19","provider":"The University of Birmingham","total":9125,"Africa":525,"Asia":5760,"Australasia":35,"European Union":1575,"Middle East":550,"North America":430,"Other Europe":180,"South America":70},{"year":"2018/19","provider":"University of the Arts, London","total":9695,"Africa":80,"Asia":5635,"Australasia":65,"European Union":2450,"Middle East":200,"North America":660,"Other Europe":480,"South America":120},{"year":"2018/19","provider":"Imperial College of Science, Technology and Medicine","total":10075,"Africa":235,"Asia":5205,"Australasia":70,"European Union":3305,"Middle East":365,"North America":410,"Other Europe":385,"South America":105},{"year":"2018/19","provider":"The University of Bristol","total":6505,"Africa":245,"Asia":4125,"Australasia":15,"European Union":1305,"Middle East":235,"North America":285,"Other Europe":205,"South America":90},{"year":"2018/19","provider":"The University of Leeds","total":9235,"Africa":500,"Asia":5600,"Australasia":30,"European Union":1545,"Middle East":1010,"North America":315,"Other Europe":155,"South America":80},{"year":"2018/19","provider":"Ulster University","total":2360,"Africa":100,"Asia":485,"Australasia":0,"European Union":1605,"Middle East":50,"North America":80,"Other Europe":15,"South America":15},{"year":"2018/19","provider":"The University of Greenwich","total":4115,"Africa":305,"Asia":1900,"Australasia":15,"European Union":1355,"Middle East":165,"North America":155,"Other Europe":180,"South America":45},{"year":"2018/19","provider":"The University of Oxford","total":8500,"Africa":410,"Asia":2465,"Australasia":400,"European Union":2630,"Middle East":220,"North America":1750,"Other Europe":465,"South America":160},{"year":"2018/19","provider":"The University of Warwick","total":9580,"Africa":360,"Asia":5560,"Australasia":35,"European Union":2700,"Middle East":320,"North America":170,"Other Europe":365,"South America":75},{"year":"2018/19","provider":"The University of Southampton","total":6685,"Africa":215,"Asia":3905,"Australasia":10,"European Union":1750,"Middle East":305,"North America":290,"Other Europe":150,"South America":55},{"year":"2018/19","provider":"University of the West of England, Bristol","total":3950,"Africa":545,"Asia":1775,"Australasia":15,"European Union":1040,"Middle East":310,"North America":150,"Other Europe":85,"South America":35},{"year":"2019/20","provider":"University College London","total":20460,"Africa":415,"Asia":11775,"Australasia":125,"European Union":4905,"Middle East":680,"North America":1390,"Other Europe":815,"South America":355},{"year":"2019/20","provider":"BPP University","total":4620,"Africa":345,"Asia":3585,"Australasia":15,"European Union":345,"Middle East":90,"North America":120,"Other Europe":100,"South America":15},{"year":"2019/20","provider":"University of Hertfordshire","total":6325,"Africa":840,"Asia":4115,"Australasia":15,"European Union":900,"Middle East":210,"North America":110,"Other Europe":105,"South America":35},{"year":"2019/20","provider":"The University of Manchester","total":15335,"Africa":575,"Asia":9330,"Australasia":30,"European Union":3060,"Middle East":1230,"North America":415,"Other Europe":405,"South America":290},{"year":"2019/20","provider":"The University of Edinburgh","total":14625,"Africa":540,"Asia":7000,"Australasia":90,"European Union":3735,"Middle East":370,"North America":2040,"Other Europe":650,"South America":200},{"year":"2019/20","provider":"King's College London","total":13475,"Africa":280,"Asia":6285,"Australasia":70,"European Union":4400,"Middle East":655,"North America":820,"Other Europe":785,"South America":180},{"year":"2019/20","provider":"The University of Glasgow","total":10490,"Africa":305,"Asia":5125,"Australasia":20,"European Union":3240,"Middle East":505,"North America":935,"Other Europe":255,"South America":110},{"year":"2019/20","provider":"Coventry University","total":13445,"Africa":1410,"Asia":7170,"Australasia":10,"European Union":3820,"Middle East":705,"North America":80,"Other Europe":225,"South America":25},{"year":"2019/20","provider":"The University of East London","total":3610,"Africa":170,"Asia":2535,"Australasia":5,"European Union":480,"Middle East":80,"North America":255,"Other Europe":65,"South America":15},{"year":"2019/20","provider":"The University of Birmingham","total":10025,"Africa":550,"Asia":6655,"Australasia":45,"European Union":1495,"Middle East":590,"North America":430,"Other Europe":175,"South America":80},{"year":"2019/20","provider":"University of the Arts, London","total":10755,"Africa":75,"Asia":6475,"Australasia":80,"European Union":2635,"Middle East":215,"North America":675,"Other Europe":485,"South America":115},{"year":"2019/20","provider":"Imperial College of Science, Technology and Medicine","total":10615,"Africa":265,"Asia":5785,"Australasia":65,"European Union":3215,"Middle East":410,"North America":385,"Other Europe":390,"South America":95},{"year":"2019/20","provider":"The University of Bristol","total":7165,"Africa":270,"Asia":4670,"Australasia":20,"European Union":1355,"Middle East":245,"North America":310,"Other Europe":210,"South America":80},{"year":"2019/20","provider":"The University of Leeds","total":10760,"Africa":545,"Asia":6950,"Australasia":35,"European Union":1525,"Middle East":1090,"North America":350,"Other Europe":190,"South America":75},{"year":"2019/20","provider":"Ulster University","total":2605,"Africa":135,"Asia":920,"Australasia":5,"European Union":1370,"Middle East":60,"North America":70,"Other Europe":15,"South America":30},{"year":"2019/20","provider":"The University of Greenwich","total":5105,"Africa":335,"Asia":2735,"Australasia":10,"European Union":1450,"Middle East":185,"North America":165,"Other Europe":185,"South America":45},{"year":"2019/20","provider":"The University of Oxford","total":8595,"Africa":410,"Asia":2615,"Australasia":365,"European Union":2595,"Middle East":245,"North America":1740,"Other Europe":460,"South America":165},{"year":"2019/20","provider":"The University of Warwick","total":10045,"Africa":355,"Asia":5955,"Australasia":35,"European Union":2745,"Middle East":330,"North America":200,"Other Europe":325,"South America":90},{"year":"2019/20","provider":"The University of Southampton","total":7660,"Africa":220,"Asia":4965,"Australasia":10,"European Union":1700,"Middle East":310,"North America":270,"Other Europe":140,"South America":45},{"year":"2019/20","provider":"University of the West of England, Bristol","total":4735,"Africa":675,"Asia":2225,"Australasia":10,"European Union":1130,"Middle East":395,"North America":180,"Other Europe":80,"South America":40},{"year":"2020/21","provider":"University College London","total":23360,"Africa":410,"Asia":14620,"Australasia":120,"European Union":5410,"Middle East":740,"North America":940,"Other Europe":870,"South America":250},{"year":"2020/21","provider":"BPP University","total":6605,"Africa":405,"Asia":5640,"Australasia":15,"European Union":255,"Middle East":75,"North America":110,"Other Europe":90,"South America":10},{"year":"2020/21","provider":"University of Hertfordshire","total":9720,"Africa":1510,"Asia":6720,"Australasia":10,"European Union":1035,"Middle East":180,"North America":105,"Other Europe":115,"South America":45},{"year":"2020/21","provider":"The University of Manchester","total":17625,"Africa":580,"Asia":11485,"Australasia":35,"European Union":3160,"Middle East":1345,"North America":360,"Other Europe":440,"South America":230},{"year":"2020/21","provider":"The University of Edinburgh","total":15590,"Africa":530,"Asia":8040,"Australasia":75,"European Union":3740,"Middle East":375,"North America":2020,"Other Europe":645,"South America":170},{"year":"2020/21","provider":"King's College London","total":15550,"Africa":305,"Asia":7960,"Australasia":70,"European Union":4645,"Middle East":785,"North America":800,"Other Europe":825,"South America":155},{"year":"2020/21","provider":"The University of Glasgow","total":13245,"Africa":375,"Asia":7815,"Australasia":20,"European Union":3095,"Middle East":605,"North America":940,"Other Europe":285,"South America":115},{"year":"2020/21","provider":"Coventry University","total":13770,"Africa":1620,"Asia":7365,"Australasia":10,"European Union":3800,"Middle East":700,"North America":70,"Other Europe":180,"South America":25},{"year":"2020/21","provider":"The University of East London","total":5220,"Africa":300,"Asia":4070,"Australasia":5,"European Union":475,"Middle East":105,"North America":200,"Other Europe":60,"South America":10},{"year":"2020/21","provider":"The University of Birmingham","total":9530,"Africa":600,"Asia":6130,"Australasia":25,"European Union":1445,"Middle East":635,"North America":425,"Other Europe":200,"South America":70},{"year":"2020/21","provider":"University of the Arts, London","total":11230,"Africa":90,"Asia":6660,"Australasia":80,"European Union":2955,"Middle East":230,"North America":620,"Other Europe":480,"South America":115},{"year":"2020/21","provider":"Imperial College of Science, Technology and Medicine","total":11265,"Africa":250,"Asia":6430,"Australasia":70,"European Union":3300,"Middle East":400,"North America":360,"Other Europe":380,"South America":80},{"year":"2020/21","provider":"The University of Bristol","total":8090,"Africa":305,"Asia":5335,"Australasia":20,"European Union":1470,"Middle East":340,"North America":325,"Other Europe":215,"South America":70},{"year":"2020/21","provider":"The University of Leeds","total":10455,"Africa":500,"Asia":6540,"Australasia":30,"European Union":1485,"Middle East":1310,"North America":325,"Other Europe":205,"South America":65},{"year":"2020/21","provider":"Ulster University","total":4025,"Africa":350,"Asia":2060,"Australasia":10,"European Union":1385,"Middle East":85,"North America":70,"Other Europe":45,"South America":25},{"year":"2020/21","provider":"The University of Greenwich","total":6955,"Africa":530,"Asia":3930,"Australasia":15,"European Union":1915,"Middle East":200,"North America":145,"Other Europe":190,"South America":35},{"year":"2020/21","provider":"The University of Oxford","total":9030,"Africa":425,"Asia":2905,"Australasia":330,"European Union":2715,"Middle East":230,"North America":1810,"Other Europe":460,"South America":165},{"year":"2020/21","provider":"The University of Warwick","total":10305,"Africa":390,"Asia":6235,"Australasia":30,"European Union":2730,"Middle East":370,"North America":180,"Other Europe":310,"South America":65},{"year":"2020/21","provider":"The University of Southampton","total":6735,"Africa":180,"Asia":4325,"Australasia":5,"European Union":1595,"Middle East":250,"North America":220,"Other Europe":130,"South America":35},{"year":"2020/21","provider":"University of the West of England, Bristol","total":5975,"Africa":970,"Asia":2925,"Australasia":10,"European Union":1170,"Middle East":575,"North America":200,"Other Europe":80,"South America":45},{"year":"2021/22","provider":"University College London","total":24145,"Africa":370,"Asia":15795,"Australasia":155,"European Union":4400,"Middle East":790,"North America":1440,"Other Europe":890,"South America":310},{"year":"2021/22","provider":"BPP University","total":8525,"Africa":315,"Asia":7855,"Australasia":10,"European Union":155,"Middle East":50,"North America":70,"Other Europe":60,"South America":10},{"year":"2021/22","provider":"University of Hertfordshire","total":13230,"Africa":2765,"Asia":9290,"Australasia":5,"European Union":785,"Middle East":150,"North America":95,"Other Europe":100,"South America":45},{"year":"2021/22","provider":"The University of Manchester","total":18170,"Africa":600,"Asia":12640,"Australasia":40,"European Union":2450,"Middle East":1345,"North America":405,"Other Europe":470,"South America":220},{"year":"2021/22","provider":"The University of Edinburgh","total":18050,"Africa":705,"Asia":9770,"Australasia":130,"European Union":3570,"Middle East":490,"North America":2515,"Other Europe":665,"South America":205},{"year":"2021/22","provider":"King's College London","total":17155,"Africa":350,"Asia":9900,"Australasia":65,"European Union":3840,"Middle East":895,"North America":980,"Other Europe":910,"South America":205},{"year":"2021/22","provider":"The University of Glasgow","total":17390,"Africa":520,"Asia":11725,"Australasia":30,"European Union":2595,"Middle East":785,"North America":1270,"Other Europe":330,"South America":130},{"year":"2021/22","provider":"Coventry University","total":15565,"Africa":1790,"Asia":10570,"Australasia":10,"European Union":2355,"Middle East":565,"North America":75,"Other Europe":175,"South America":25},{"year":"2021/22","provider":"The University of East London","total":6715,"Africa":435,"Asia":5470,"Australasia":5,"European Union":345,"Middle East":145,"North America":220,"Other Europe":80,"South America":15},{"year":"2021/22","provider":"The University of Birmingham","total":9555,"Africa":560,"Asia":6565,"Australasia":20,"European Union":1060,"Middle East":650,"North America":440,"Other Europe":210,"South America":55},{"year":"2021/22","provider":"University of the Arts, London","total":12060,"Africa":110,"Asia":7920,"Australasia":95,"European Union":2340,"Middle East":245,"North America":730,"Other Europe":515,"South America":105},{"year":"2021/22","provider":"Imperial College of Science, Technology and Medicine","total":11320,"Africa":225,"Asia":7055,"Australasia":70,"European Union":2720,"Middle East":390,"North America":375,"Other Europe":395,"South America":95},{"year":"2021/22","provider":"The University of Bristol","total":8975,"Africa":295,"Asia":6400,"Australasia":15,"European Union":1225,"Middle East":445,"North America":290,"Other Europe":225,"South America":65},{"year":"2021/22","provider":"The University of Leeds","total":11125,"Africa":565,"Asia":7530,"Australasia":25,"European Union":1090,"Middle East":1285,"North America":325,"Other Europe":210,"South America":90},{"year":"2021/22","provider":"Ulster University","total":7160,"Africa":1680,"Asia":3900,"Australasia":10,"European Union":1280,"Middle East":115,"North America":60,"Other Europe":110,"South America":10},{"year":"2021/22","provider":"The University of Greenwich","total":10035,"Africa":905,"Asia":6950,"Australasia":15,"European Union":1475,"Middle East":195,"North America":210,"Other Europe":245,"South America":40},{"year":"2021/22","provider":"The University of Oxford","total":9265,"Africa":455,"Asia":3125,"Australasia":360,"European Union":2415,"Middle East":255,"North America":2015,"Other Europe":440,"South America":200},{"year":"2021/22","provider":"The University of Warwick","total":11065,"Africa":420,"Asia":7360,"Australasia":40,"European Union":2170,"Middle East":440,"North America":180,"Other Europe":345,"South America":105},{"year":"2021/22","provider":"The University of Southampton","total":8635,"Africa":195,"Asia":6400,"Australasia":10,"European Union":1335,"Middle East":270,"North America":230,"Other Europe":150,"South America":50},{"year":"2021/22","provider":"University of the West of England, Bristol","total":7895,"Africa":1790,"Asia":4065,"Australasia":5,"European Union":970,"Middle East":685,"North America":225,"Other Europe":105,"South America":45},{"year":"2022/23","provider":"University College London","total":28120,"Africa":405,"Asia":19750,"Australasia":190,"European Union":4175,"Middle East":910,"North America":1525,"Other Europe":870,"South America":295},{"year":"2022/23","provider":"BPP University","total":19205,"Africa":885,"Asia":17915,"Australasia":5,"European Union":180,"Middle East":55,"North America":90,"Other Europe":65,"South America":10},{"year":"2022/23","provider":"University of Hertfordshire","total":17095,"Africa":3375,"Asia":12750,"Australasia":5,"European Union":555,"Middle East":155,"North America":85,"Other Europe":120,"South America":50},{"year":"2022/23","provider":"The University of Manchester","total":18515,"Africa":655,"Asia":13310,"Australasia":40,"European Union":1920,"Middle East":1470,"North America":405,"Other Europe":485,"South America":230},{"year":"2022/23","provider":"The University of Edinburgh","total":16625,"Africa":465,"Asia":10090,"Australasia":95,"European Union":2705,"Middle East":455,"North America":2110,"Other Europe":550,"South America":155},{"year":"2022/23","provider":"King's College London","total":15995,"Africa":385,"Asia":9465,"Australasia":100,"European Union":3195,"Middle East":930,"North America":885,"Other Europe":845,"South America":195},{"year":"2022/23","provider":"The University of Glasgow","total":15200,"Africa":480,"Asia":10205,"Australasia":30,"European Union":1990,"Middle East":785,"North America":1220,"Other Europe":365,"South America":125},{"year":"2022/23","provider":"Coventry University","total":16285,"Africa":1565,"Asia":12865,"Australasia":5,"European Union":1260,"Middle East":385,"North America":55,"Other Europe":145,"South America":10},{"year":"2022/23","provider":"The University of East London","total":10355,"Africa":745,"Asia":8920,"Australasia":10,"European Union":210,"Middle East":185,"North America":180,"Other Europe":90,"South America":15},{"year":"2022/23","provider":"The University of Birmingham","total":10760,"Africa":660,"Asia":7570,"Australasia":25,"European Union":865,"Middle East":820,"North America":495,"Other Europe":255,"South America":70},{"year":"2022/23","provider":"University of the Arts, London","total":12990,"Africa":115,"Asia":9455,"Australasia":90,"European Union":1715,"Middle East":270,"North America":710,"Other Europe":510,"South America":125},{"year":"2022/23","provider":"Imperial College of Science, Technology and Medicine","total":11505,"Africa":230,"Asia":7445,"Australasia":60,"European Union":2530,"Middle East":405,"North America":375,"Other Europe":385,"South America":75},{"year":"2022/23","provider":"The University of Bristol","total":9815,"Africa":310,"Asia":7215,"Australasia":15,"European Union":1070,"Middle East":560,"North America":310,"Other Europe":250,"South America":85},{"year":"2022/23","provider":"The University of Leeds","total":12570,"Africa":610,"Asia":9015,"Australasia":25,"European Union":850,"Middle East":1425,"North America":345,"Other Europe":205,"South America":95},{"year":"2022/23","provider":"Ulster University","total":10265,"Africa":3070,"Asia":5105,"Australasia":15,"European Union":1615,"Middle East":210,"North America":60,"Other Europe":185,"South America":10},{"year":"2022/23","provider":"The University of Greenwich","total":11485,"Africa":1800,"Asia":7940,"Australasia":15,"European Union":1045,"Middle East":180,"North America":225,"Other Europe":260,"South America":25},{"year":"2022/23","provider":"The University of Oxford","total":9585,"Africa":455,"Asia":3405,"Australasia":455,"European Union":2350,"Middle East":265,"North America":2040,"Other Europe":470,"South America":150},{"year":"2022/23","provider":"The University of Warwick","total":10955,"Africa":430,"Asia":7605,"Australasia":30,"European Union":1845,"Middle East":415,"North America":185,"Other Europe":355,"South America":95},{"year":"2022/23","provider":"The University of Southampton","total":10520,"Africa":195,"Asia":8550,"Australasia":10,"European Union":1085,"Middle East":305,"North America":205,"Other Europe":135,"South America":40},{"year":"2022/23","provider":"University of the West of England, Bristol","total":9350,"Africa":2325,"Asia":5025,"Australasia":10,"European Union":785,"Middle East":750,"North America":255,"Other Europe":145,"South America":55},{"year":"2023/24","provider":"University College London","total":26020,"Africa":330,"Asia":18860,"Australasia":185,"European Union":3265,"Middle East":855,"North America":1405,"Other Europe":840,"South America":275},{"year":"2023/24","provider":"BPP University","total":23705,"Africa":1010,"Asia":22280,"Australasia":5,"European Union":175,"Middle East":60,"North America":100,"Other Europe":60,"South America":5},{"year":"2023/24","provider":"University of Hertfordshire","total":18895,"Africa":3285,"Asia":14835,"Australasia":5,"European Union":335,"Middle East":190,"North America":75,"Other Europe":125,"South America":50},{"year":"2023/24","provider":"The University of Manchester","total":18660,"Africa":640,"Asia":13830,"Australasia":50,"European Union":1410,"Middle East":1560,"North America":425,"Other Europe":535,"South America":215},{"year":"2023/24","provider":"The University of Edinburgh","total":17020,"Africa":525,"Asia":10375,"Australasia":135,"European Union":2575,"Middle East":480,"North America":2230,"Other Europe":555,"South America":145},{"year":"2023/24","provider":"King's College London","total":14970,"Africa":395,"Asia":9115,"Australasia":80,"European Union":2340,"Middle East":1080,"North America":935,"Other Europe":820,"South America":195},{"year":"2023/24","provider":"The University of Glasgow","total":12935,"Africa":560,"Asia":8180,"Australasia":35,"European Union":1580,"Middle East":805,"North America":1270,"Other Europe":390,"South America":115},{"year":"2023/24","provider":"Coventry University","total":12380,"Africa":1180,"Asia":10155,"Australasia":0,"European Union":580,"Middle East":295,"North America":50,"Other Europe":105,"South America":10},{"year":"2023/24","provider":"The University of East London","total":8850,"Africa":505,"Asia":7905,"Australasia":10,"European Union":135,"Middle East":120,"North America":120,"Other Europe":50,"South America":10},{"year":"2023/24","provider":"The University of Birmingham","total":10010,"Africa":585,"Asia":7280,"Australasia":25,"European Union":565,"Middle East":825,"North America":450,"Other Europe":230,"South America":50},{"year":"2023/24","provider":"University of the Arts, London","total":12405,"Africa":110,"Asia":9315,"Australasia":100,"European Union":1260,"Middle East":250,"North America":740,"Other Europe":490,"South America":140},{"year":"2023/24","provider":"Imperial College of Science, Technology and Medicine","total":11380,"Africa":215,"Asia":7575,"Australasia":80,"European Union":2210,"Middle East":420,"North America":400,"Other Europe":395,"South America":90},{"year":"2023/24","provider":"The University of Bristol","total":10385,"Africa":320,"Asia":8010,"Australasia":15,"European Union":850,"Middle East":550,"North America":295,"Other Europe":255,"South America":85},{"year":"2023/24","provider":"The University of Leeds","total":13920,"Africa":545,"Asia":10775,"Australasia":25,"European Union":570,"Middle East":1390,"North America":330,"Other Europe":185,"South America":100},{"year":"2023/24","provider":"Ulster University","total":10375,"Africa":2465,"Asia":5510,"Australasia":20,"European Union":1960,"Middle East":220,"North America":50,"Other Europe":135,"South America":5},{"year":"2023/24","provider":"The University of Greenwich","total":11540,"Africa":1440,"Asia":8490,"Australasia":10,"European Union":780,"Middle East":180,"North America":265,"Other Europe":345,"South America":25},{"year":"2023/24","provider":"The University of Oxford","total":9970,"Africa":450,"Asia":3700,"Australasia":450,"European Union":2255,"Middle East":300,"North America":2145,"Other Europe":510,"South America":160},{"year":"2023/24","provider":"The University of Warwick","total":10830,"Africa":435,"Asia":7705,"Australasia":30,"European Union":1440,"Middle East":495,"North America":175,"Other Europe":450,"South America":100},{"year":"2023/24","provider":"The University of Southampton","total":10380,"Africa":220,"Asia":8590,"Australasia":10,"European Union":805,"Middle East":385,"North America":180,"Other Europe":150,"South America":40},{"year":"2023/24","provider":"University of the West of England, Bristol","total":8345,"Africa":1635,"Asia":4790,"Australasia":10,"European Union":580,"Middle East":840,"North America":235,"Other Europe":210,"South America":45},{"year":"2024/25","provider":"University College London","total":26610,"Africa":380,"Asia":19675,"Australasia":190,"European Union":2735,"Middle East":915,"North America":1550,"Other Europe":845,"South America":325},{"year":"2024/25","provider":"BPP University","total":21865,"Africa":1100,"Asia":20470,"Australasia":5,"European Union":130,"Middle East":50,"North America":75,"Other Europe":35,"South America":5},{"year":"2024/25","provider":"University of Hertfordshire","total":19310,"Africa":2425,"Asia":16230,"Australasia":10,"European Union":225,"Middle East":185,"North America":90,"Other Europe":115,"South America":25},{"year":"2024/25","provider":"The University of Manchester","total":18515,"Africa":580,"Asia":14020,"Australasia":50,"European Union":1055,"Middle East":1560,"North America":465,"Other Europe":615,"South America":170},{"year":"2024/25","provider":"The University of Edinburgh","total":16235,"Africa":405,"Asia":10285,"Australasia":110,"European Union":2105,"Middle East":540,"North America":2030,"Other Europe":595,"South America":165},{"year":"2024/25","provider":"King's College London","total":15690,"Africa":385,"Asia":9650,"Australasia":75,"European Union":2385,"Middle East":1175,"North America":910,"Other Europe":905,"South America":205},{"year":"2024/25","provider":"The University of Glasgow","total":13880,"Africa":395,"Asia":9700,"Australasia":35,"European Union":1210,"Middle East":760,"North America":1290,"Other Europe":365,"South America":125},{"year":"2024/25","provider":"Coventry University","total":13300,"Africa":1055,"Asia":11550,"Australasia":5,"European Union":415,"Middle East":140,"North America":45,"Other Europe":85,"South America":5},{"year":"2024/25","provider":"The University of East London","total":13230,"Africa":585,"Asia":12090,"Australasia":15,"European Union":130,"Middle East":155,"North America":150,"Other Europe":80,"South America":30},{"year":"2024/25","provider":"The University of Birmingham","total":12485,"Africa":605,"Asia":9705,"Australasia":15,"European Union":460,"Middle East":900,"North America":455,"Other Europe":280,"South America":60},{"year":"2024/25","provider":"University of the Arts, London","total":12385,"Africa":95,"Asia":9500,"Australasia":95,"European Union":1040,"Middle East":250,"North America":790,"Other Europe":480,"South America":130},{"year":"2024/25","provider":"Imperial College of Science, Technology and Medicine","total":11905,"Africa":240,"Asia":8050,"Australasia":95,"European Union":1965,"Middle East":490,"North America":470,"Other Europe":495,"South America":105},{"year":"2024/25","provider":"The University of Bristol","total":10900,"Africa":300,"Asia":8575,"Australasia":20,"European Union":715,"Middle East":565,"North America":345,"Other Europe":295,"South America":85},{"year":"2024/25","provider":"The University of Leeds","total":10890,"Africa":475,"Asia":8065,"Australasia":30,"European Union":405,"Middle East":1350,"North America":310,"Other Europe":160,"South America":95},{"year":"2024/25","provider":"Ulster University","total":10710,"Africa":1890,"Asia":6165,"Australasia":20,"European Union":2360,"Middle East":140,"North America":60,"Other Europe":75,"South America":10},{"year":"2024/25","provider":"The University of Greenwich","total":10165,"Africa":1120,"Asia":7540,"Australasia":10,"European Union":585,"Middle East":200,"North America":285,"Other Europe":385,"South America":40},{"year":"2024/25","provider":"The University of Oxford","total":9755,"Africa":445,"Asia":3725,"Australasia":450,"European Union":2030,"Middle East":315,"North America":2175,"Other Europe":465,"South America":145},{"year":"2024/25","provider":"The University of Warwick","total":9475,"Africa":355,"Asia":6860,"Australasia":30,"European Union":1150,"Middle East":440,"North America":155,"Other Europe":405,"South America":75},{"year":"2024/25","provider":"The University of Southampton","total":9060,"Africa":255,"Asia":7260,"Australasia":15,"European Union":685,"Middle East":450,"North America":195,"Other Europe":160,"South America":40},{"year":"2024/25","provider":"University of the West of England, Bristol","total":9030,"Africa":1685,"Asia":5305,"Australasia":15,"European Union":455,"Middle East":1020,"North America":255,"Other Europe":255,"South America":40}],"eu_countries_data":[{"year":"2018/19","France":14090,"Germany":13760,"Italy":14570,"Spain":10670,"Ireland":9730,"Poland":8620,"Romania":9870,"Netherlands":3860,"Portugal":6150,"Greece":10050,"Belgium":3205,"Sweden":2970,"Bulgaria":6125,"Czech Republic":2770,"Denmark":1565,"Finland":2105,"Austria":2010,"Hungary":2385,"Croatia":1125,"Lithuania":4420,"Latvia":1320,"Slovakia":1820,"Luxembourg":1135,"Malta":815,"Slovenia":415,"Estonia":925,"Cyprus (European Union)":8815},{"year":"2019/20","France":14030,"Germany":12890,"Italy":14630,"Spain":11285,"Ireland":9140,"Poland":9335,"Romania":10835,"Netherlands":3685,"Portugal":7195,"Greece":9800,"Belgium":3140,"Sweden":2940,"Bulgaria":5965,"Czech Republic":2915,"Denmark":1500,"Finland":2000,"Austria":1965,"Hungary":2530,"Croatia":1185,"Lithuania":4415,"Latvia":1350,"Slovakia":1950,"Luxembourg":1155,"Malta":770,"Slovenia":420,"Estonia":865,"Cyprus (European Union)":8490},{"year":"2020/21","France":14090,"Germany":12250,"Italy":14615,"Spain":12295,"Ireland":9740,"Poland":10755,"Romania":12860,"Netherlands":3620,"Portugal":8470,"Greece":9555,"Belgium":3085,"Sweden":2995,"Bulgaria":5770,"Czech Republic":3045,"Denmark":1475,"Finland":1890,"Austria":1920,"Hungary":2650,"Croatia":1180,"Lithuania":4300,"Latvia":1450,"Slovakia":2100,"Luxembourg":1160,"Malta":725,"Slovenia":405,"Estonia":835,"Cyprus (European Union)":8135},{"year":"2021/22","France":11870,"Germany":9915,"Italy":11325,"Spain":10330,"Ireland":9840,"Poland":7910,"Romania":8915,"Netherlands":2975,"Portugal":6170,"Greece":7100,"Belgium":2475,"Sweden":2445,"Bulgaria":4005,"Czech Republic":2265,"Denmark":1155,"Finland":1315,"Austria":1550,"Hungary":2055,"Croatia":860,"Lithuania":2850,"Latvia":1115,"Slovakia":1620,"Luxembourg":950,"Malta":630,"Slovenia":310,"Estonia":615,"Cyprus (European Union)":6170},{"year":"2022/23","France":10305,"Germany":8240,"Italy":9220,"Spain":8730,"Ireland":9410,"Poland":5710,"Romania":6020,"Netherlands":2610,"Portugal":4370,"Greece":5455,"Belgium":2100,"Sweden":1955,"Bulgaria":2585,"Czech Republic":1710,"Denmark":890,"Finland":910,"Austria":1310,"Hungary":1540,"Croatia":580,"Lithuania":1805,"Latvia":790,"Slovakia":1200,"Luxembourg":840,"Malta":495,"Slovenia":250,"Estonia":430,"Cyprus (European Union)":4765},{"year":"2023/24","France":8665,"Germany":7095,"Italy":7150,"Spain":7105,"Ireland":9670,"Poland":3660,"Romania":4115,"Netherlands":2235,"Portugal":2890,"Greece":4145,"Belgium":1825,"Sweden":1490,"Bulgaria":1550,"Czech Republic":1240,"Denmark":680,"Finland":640,"Austria":1065,"Hungary":1080,"Croatia":365,"Lithuania":935,"Latvia":495,"Slovakia":820,"Luxembourg":730,"Malta":420,"Slovenia":180,"Estonia":280,"Cyprus (European Union)":3695},{"year":"2024/25","France":7840,"Germany":6780,"Italy":6010,"Spain":6100,"Ireland":9800,"Poland":2390,"Romania":2435,"Netherlands":2055,"Portugal":2050,"Greece":3385,"Belgium":1640,"Sweden":1170,"Bulgaria":960,"Czech Republic":990,"Denmark":555,"Finland":415,"Austria":955,"Hungary":750,"Croatia":265,"Lithuania":525,"Latvia":320,"Slovakia":540,"Luxembourg":680,"Malta":375,"Slovenia":140,"Estonia":205,"Cyprus (European Union)":3170}],"eu_countries":["France","Germany","Italy","Spain","Ireland","Poland","Romania","Netherlands","Portugal","Greece","Belgium","Sweden","Bulgaria","Czech Republic","Denmark","Finland","Austria","Hungary","Croatia","Lithuania","Latvia","Slovakia","Luxembourg","Malta","Slovenia","Estonia","Cyprus (European Union)"],"yoy_data":[{"year":"2019/20","Africa":12.3,"Asia":22.5,"Australasia":-3.4,"European Union":0.8,"Middle East":6.2,"North America":-0.3,"Other Europe":0.9,"South America":-0.6,"Total":11.7},{"year":"2020/21","Africa":28.8,"Asia":11.4,"Australasia":-7.5,"European Union":3.4,"Middle East":7.4,"North America":-6.2,"Other Europe":-1.0,"South America":-11.7,"Total":8.3},{"year":"2021/22","Africa":58.0,"Asia":24.3,"Australasia":1.9,"European Union":-21.4,"Middle East":5.1,"North America":15.0,"Other Europe":2.9,"South America":8.7,"Total":12.5},{"year":"2022/23","Africa":45.8,"Asia":19.8,"Australasia":7.2,"European Union":-20.5,"Middle East":2.8,"North America":-1.7,"Other Europe":1.9,"South America":-1.8,"Total":12.4},{"year":"2023/24","Africa":-13.8,"Asia":0.4,"Australasia":5.3,"European Union":-21.1,"Middle East":3.2,"North America":2.8,"Other Europe":3.0,"South America":-4.0,"Total":-3.8},{"year":"2024/25","Africa":-22.9,"Asia":-3.2,"Australasia":1.5,"European Union":-15.6,"Middle East":0.3,"North America":3.2,"Other Europe":0.7,"South America":3.0,"Total":-6.1}]};

const COLORS = {
  "Asia": "#3b82f6", "European Union": "#f59e0b", "Africa": "#10b981",
  "North America": "#ef4444", "Middle East": "#8b5cf6", "Other Europe": "#f97316",
  "South America": "#06b6d4", "Australasia": "#ec4899",
  "India": "#f97316", "China": "#ef4444", "Nigeria": "#10b981",
  "Pakistan": "#3b82f6", "Nepal": "#8b5cf6", "United States": "#6366f1",
};
const REGION_COLORS = ["#3b82f6","#f59e0b","#10b981","#ef4444","#8b5cf6","#f97316","#06b6d4","#ec4899"];
const fmt = (n) => n >= 1000 ? `${(n/1000).toFixed(n>=10000?0:1)}K` : String(n);
const fmtFull = (n) => n?.toLocaleString() ?? "0";
const shortName = (name) => {
  const map = {"Hong Kong (Special Administrative Region of China)":"Hong Kong","Cyprus (European Union)":"Cyprus (EU)","Korea (South)":"South Korea","United Arab Emirates":"UAE","Imperial College of Science, Technology and Medicine":"Imperial College London","University of the West of England, Bristol":"UWE Bristol","University of the Arts, London":"UAL London"};
  return map[name] || name.replace("The University of ","U. of ").replace("University of ","U. of ").replace("University College ","UC ");
};

const MetricCard = ({title, value, sub, trend, color="blue"}) => (
  <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
    <div className="text-xs font-medium text-gray-500 uppercase tracking-wide">{title}</div>
    <div className={`text-2xl font-bold mt-1 text-${color}-600`}>{value}</div>
    {sub && <div className="text-xs text-gray-400 mt-1">{sub}</div>}
    {trend !== undefined && (
      <div className={`text-xs mt-1 font-semibold ${trend >= 0 ? "text-emerald-500" : "text-red-500"}`}>
        {trend >= 0 ? "▲" : "▼"} {Math.abs(trend)}%
      </div>
    )}
  </div>
);

const CustomTooltip = ({active, payload, label}) => {
  if (!active || !payload) return null;
  return (
    <div className="bg-white p-3 rounded-lg shadow-lg border text-xs max-h-64 overflow-auto">
      <div className="font-bold mb-1">{label}</div>
      {payload.map((p,i) => (
        <div key={i} className="flex justify-between gap-4">
          <span style={{color:p.color}}>{shortName(p.name)}</span>
          <span className="font-mono">{fmtFull(p.value)}</span>
        </div>
      ))}
    </div>
  );
};

// --- PAGES ---
const OverviewPage = () => {
  const latest = DATA.region_year_data[DATA.region_year_data.length - 1];
  const prev = DATA.region_year_data[DATA.region_year_data.length - 2];
  const yoyLatest = DATA.yoy_data[DATA.yoy_data.length - 1];
  const pieData = DATA.regions.map((r,i) => ({name: r, value: latest[r], fill: REGION_COLORS[i]}));
  
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <MetricCard title="총 유학생 (2024/25)" value={fmtFull(latest.Total)} trend={yoyLatest.Total} color="blue" />
        <MetricCard title="아시아" value={fmtFull(latest.Asia)} trend={yoyLatest.Asia} sub={`비중 ${(latest.Asia/latest.Total*100).toFixed(1)}%`} color="blue" />
        <MetricCard title="EU" value={fmtFull(latest["European Union"])} trend={yoyLatest["European Union"]} sub={`비중 ${(latest["European Union"]/latest.Total*100).toFixed(1)}%`} color="amber" />
        <MetricCard title="아프리카" value={fmtFull(latest.Africa)} trend={yoyLatest.Africa} sub={`비중 ${(latest.Africa/latest.Total*100).toFixed(1)}%`} color="emerald" />
      </div>

      <div className="bg-white rounded-xl p-4 shadow-sm border">
        <h3 className="text-sm font-bold mb-3">영국 유학생 총 인원 추이</h3>
        <ResponsiveContainer width="100%" height={280}>
          <ComposedChart data={DATA.region_year_data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="year" tick={{fontSize:11}} />
            <YAxis tickFormatter={fmt} tick={{fontSize:11}} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="Total" fill="#3b82f6" radius={[4,4,0,0]} opacity={0.3} />
            <Line dataKey="Total" stroke="#3b82f6" strokeWidth={2.5} dot={{r:4}} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl p-4 shadow-sm border">
          <h3 className="text-sm font-bold mb-3">지역별 유학생 구성 (2024/25)</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={pieData} dataKey="value" cx="50%" cy="50%" outerRadius={95} innerRadius={45}
                label={({name, percent}) => `${shortName(name)} ${(percent*100).toFixed(0)}%`} labelLine={true}
                style={{fontSize:10}}>
                {pieData.map((d,i) => <Cell key={i} fill={d.fill} />)}
              </Pie>
              <Tooltip formatter={fmtFull} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border">
          <h3 className="text-sm font-bold mb-3">지역별 유학생 추이 (Stacked Area)</h3>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={DATA.region_year_data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="year" tick={{fontSize:10}} />
              <YAxis tickFormatter={fmt} tick={{fontSize:10}} />
              <Tooltip content={<CustomTooltip />} />
              {DATA.regions.map((r,i) => (
                <Area key={r} type="monotone" dataKey={r} stackId="1" stroke={REGION_COLORS[i]} fill={REGION_COLORS[i]} fillOpacity={0.7} />
              ))}
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-xl p-4 shadow-sm border">
        <h3 className="text-sm font-bold mb-3">전년 대비 변화율 (%)</h3>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={DATA.yoy_data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="year" tick={{fontSize:11}} />
            <YAxis tick={{fontSize:11}} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{fontSize:10}} />
            <ReferenceLine y={0} stroke="#666" />
            <Bar dataKey="Total" fill="#3b82f6" radius={[3,3,0,0]} name="전체" />
            <Bar dataKey="European Union" fill="#f59e0b" radius={[3,3,0,0]} name="EU" />
            <Bar dataKey="Asia" fill="#10b981" radius={[3,3,0,0]} name="아시아" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

const RegionPage = () => {
  const [sel, setSel] = useState("Asia");
  const regionTrend = DATA.region_year_data.map(d => ({year: d.year, value: d[sel], share: (d[sel]/d.Total*100).toFixed(1)}));
  
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {DATA.regions.map((r,i) => (
          <button key={r} onClick={() => setSel(r)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${sel===r ? "text-white shadow-md" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}
            style={sel===r ? {backgroundColor: REGION_COLORS[i]} : {}}>
            {r}
          </button>
        ))}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl p-4 shadow-sm border">
          <h3 className="text-sm font-bold mb-3">{sel} 유학생 추이</h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={regionTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="year" tick={{fontSize:11}} />
              <YAxis tickFormatter={fmt} tick={{fontSize:11}} />
              <Tooltip formatter={fmtFull} />
              <Area type="monotone" dataKey="value" stroke={COLORS[sel] || "#3b82f6"} fill={COLORS[sel] || "#3b82f6"} fillOpacity={0.2} strokeWidth={2.5} name={sel} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border">
          <h3 className="text-sm font-bold mb-3">전체 대비 비중 변화 (%)</h3>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={regionTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="year" tick={{fontSize:11}} />
              <YAxis tick={{fontSize:11}} domain={['auto','auto']} />
              <Tooltip />
              <Line type="monotone" dataKey="share" stroke={COLORS[sel] || "#3b82f6"} strokeWidth={2.5} dot={{r:5}} name="비중(%)" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-xl p-4 shadow-sm border">
        <h3 className="text-sm font-bold mb-3">전 지역 비교 추이</h3>
        <ResponsiveContainer width="100%" height={320}>
          <LineChart data={DATA.region_year_data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="year" tick={{fontSize:11}} />
            <YAxis tickFormatter={fmt} tick={{fontSize:10}} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{fontSize:10}} />
            {DATA.regions.map((r,i) => (
              <Line key={r} type="monotone" dataKey={r} stroke={REGION_COLORS[i]} strokeWidth={sel===r?3:1.5} dot={{r:sel===r?4:2}} opacity={sel===r?1:0.5} />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

const CountryPage = () => {
  const topCountries = ["India","China","Nigeria","Pakistan","Nepal","United States","Bangladesh","Malaysia","France","Germany"];
  const [selected, setSelected] = useState(topCountries.slice(0,5));
  const toggle = (c) => setSelected(prev => prev.includes(c) ? prev.filter(x=>x!==c) : [...prev, c]);
  
  const countryColors = {};
  const palette = ["#ef4444","#3b82f6","#10b981","#f59e0b","#8b5cf6","#06b6d4","#ec4899","#f97316","#84cc16","#6366f1","#14b8a6","#e11d48","#a855f7","#0ea5e9","#d946ef"];
  DATA.top30_countries.forEach((c,i) => { countryColors[c] = palette[i % palette.length]; });

  const latestData = DATA.country_year_data[DATA.country_year_data.length-1];
  const barData = DATA.top30_countries.slice(0,15).map(c => ({name: shortName(c), value: latestData[c], region: DATA.country_regions[c]}));

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl p-4 shadow-sm border">
        <h3 className="text-sm font-bold mb-3">상위 15개국 유학생 수 (2024/25)</h3>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={barData} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis type="number" tickFormatter={fmt} tick={{fontSize:10}} />
            <YAxis type="category" dataKey="name" tick={{fontSize:10}} width={100} />
            <Tooltip formatter={fmtFull} />
            <Bar dataKey="value" radius={[0,4,4,0]} name="유학생 수">
              {barData.map((d,i) => <Cell key={i} fill={COLORS[d.region] || REGION_COLORS[i%8]} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white rounded-xl p-4 shadow-sm border">
        <h3 className="text-sm font-bold mb-2">국가별 추이 비교</h3>
        <div className="flex flex-wrap gap-1.5 mb-3">
          {DATA.top30_countries.slice(0,20).map(c => (
            <button key={c} onClick={() => toggle(c)}
              className={`px-2 py-1 rounded-full text-xs transition-all ${selected.includes(c) ? "text-white shadow" : "bg-gray-100 text-gray-500"}`}
              style={selected.includes(c) ? {backgroundColor: countryColors[c]} : {}}>
              {shortName(c)}
            </button>
          ))}
        </div>
        <ResponsiveContainer width="100%" height={320}>
          <LineChart data={DATA.country_year_data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="year" tick={{fontSize:11}} />
            <YAxis tickFormatter={fmt} tick={{fontSize:10}} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{fontSize:10}} formatter={shortName} />
            {selected.map(c => (
              <Line key={c} type="monotone" dataKey={c} stroke={countryColors[c]} strokeWidth={2} dot={{r:3}} />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

const UniversityPage = () => {
  const [selUni, setSelUni] = useState("University College London");
  const uniData = DATA.provider_year_data.filter(d => d.provider === selUni);
  
  const latestProviders = DATA.provider_year_data.filter(d => d.year === "2024/25").sort((a,b) => b.total - a.total);
  const barData = latestProviders.slice(0,15).map(d => ({name: shortName(d.provider), total: d.total, Asia: d.Asia, EU: d["European Union"], Africa: d.Africa}));

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl p-4 shadow-sm border">
        <h3 className="text-sm font-bold mb-3">대학별 유학생 수 Top 15 (2024/25)</h3>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={barData} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis type="number" tickFormatter={fmt} tick={{fontSize:10}} />
            <YAxis type="category" dataKey="name" tick={{fontSize:9}} width={130} />
            <Tooltip formatter={fmtFull} />
            <Legend wrapperStyle={{fontSize:10}} />
            <Bar dataKey="Asia" stackId="a" fill="#3b82f6" name="아시아" />
            <Bar dataKey="EU" stackId="a" fill="#f59e0b" name="EU" />
            <Bar dataKey="Africa" stackId="a" fill="#10b981" name="아프리카" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white rounded-xl p-4 shadow-sm border">
        <h3 className="text-sm font-bold mb-2">개별 대학 분석</h3>
        <select value={selUni} onChange={e => setSelUni(e.target.value)}
          className="mb-3 p-2 border rounded-lg text-sm w-full max-w-md">
          {DATA.top_providers.map(p => <option key={p} value={p}>{p}</option>)}
        </select>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={uniData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="year" tick={{fontSize:10}} />
              <YAxis tickFormatter={fmt} tick={{fontSize:10}} />
              <Tooltip formatter={fmtFull} />
              <Legend wrapperStyle={{fontSize:10}} />
              {["Asia","European Union","Africa","Middle East","North America"].map((r,i) => (
                <Area key={r} type="monotone" dataKey={r} stackId="1" stroke={REGION_COLORS[i]} fill={REGION_COLORS[i]} fillOpacity={0.6} name={r} />
              ))}
            </AreaChart>
          </ResponsiveContainer>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={uniData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="year" tick={{fontSize:10}} />
              <YAxis tickFormatter={fmt} tick={{fontSize:10}} />
              <Tooltip formatter={fmtFull} />
              <Line type="monotone" dataKey="total" stroke="#3b82f6" strokeWidth={3} dot={{r:5}} name="총 유학생" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

const BrexitPage = () => {
  const euData = DATA.region_year_data.map(d => ({
    year: d.year, EU: d["European Union"], nonEU: d.Total - d["European Union"],
    EU_share: (d["European Union"]/d.Total*100).toFixed(1),
    Total: d.Total
  }));
  
  const euTop = ["France","Germany","Italy","Spain","Ireland","Poland","Romania","Greece","Portugal","Bulgaria","Cyprus (European Union)"];
  const euChange = euTop.map(c => {
    const v18 = DATA.eu_countries_data[0][c] || 0;
    const v24 = DATA.eu_countries_data[6][c] || 0;
    return {name: shortName(c), "2018/19": v18, "2024/25": v24, change: v18 > 0 ? ((v24-v18)/v18*100).toFixed(1) : 0};
  }).sort((a,b) => a.change - b.change);

  const indexedEU = DATA.eu_countries_data.map(d => {
    const row = {year: d.year};
    euTop.slice(0,6).forEach(c => { row[c] = ((d[c] / DATA.eu_countries_data[0][c]) * 100).toFixed(1) * 1; });
    return row;
  });

  const palette = ["#ef4444","#3b82f6","#10b981","#f59e0b","#8b5cf6","#06b6d4","#ec4899","#f97316","#84cc16","#6366f1","#14b8a6"];

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-50 to-amber-50 rounded-xl p-4 border">
        <h2 className="text-lg font-bold text-gray-800">🇬🇧 브렉시트가 영국 유학생 현황에 미친 영향</h2>
        <p className="text-xs text-gray-600 mt-1">브렉시트 전환기간 종료(2020.12.31) 이후 EU 유학생 동향 분석 — 2021/22학년도부터 EU 학생 등록금 인상 적용</p>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <MetricCard title="EU 유학생 (2018/19)" value={fmtFull(146725)} color="amber" />
        <MetricCard title="EU 유학생 (2024/25)" value={fmtFull(63600)} color="red" sub="6년간 -56.7%" />
        <MetricCard title="EU 비중 (2018/19)" value="29.6%" color="amber" />
        <MetricCard title="EU 비중 (2024/25)" value="9.3%" color="red" sub="-20.3%p 감소" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl p-4 shadow-sm border">
          <h3 className="text-sm font-bold mb-3">EU vs Non-EU 유학생 추이</h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={euData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="year" tick={{fontSize:10}} />
              <YAxis tickFormatter={fmt} tick={{fontSize:10}} />
              <Tooltip formatter={fmtFull} />
              <Legend wrapperStyle={{fontSize:10}} />
              <ReferenceLine x="2020/21" stroke="#ef4444" strokeDasharray="5 5" label={{value:"전환기간 종료", position:"top", fontSize:9, fill:"#ef4444"}} />
              <Area type="monotone" dataKey="EU" stackId="1" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.7} name="EU" />
              <Area type="monotone" dataKey="nonEU" stackId="1" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.4} name="Non-EU" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border">
          <h3 className="text-sm font-bold mb-3">EU 유학생 비중 변화 (%)</h3>
          <ResponsiveContainer width="100%" height={280}>
            <ComposedChart data={euData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="year" tick={{fontSize:10}} />
              <YAxis tick={{fontSize:10}} domain={[0,35]} />
              <Tooltip />
              <ReferenceLine x="2020/21" stroke="#ef4444" strokeDasharray="5 5" />
              <Bar dataKey="EU_share" fill="#f59e0b" opacity={0.4} radius={[4,4,0,0]} name="EU 비중(%)" />
              <Line type="monotone" dataKey="EU_share" stroke="#f59e0b" strokeWidth={2.5} dot={{r:5,fill:"#f59e0b"}} name="EU 비중(%)" />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-xl p-4 shadow-sm border">
        <h3 className="text-sm font-bold mb-3">EU 주요국 유학생 변화 (2018/19 → 2024/25)</h3>
        <ResponsiveContainer width="100%" height={340}>
          <BarChart data={euChange}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="name" tick={{fontSize:10}} />
            <YAxis tickFormatter={fmt} tick={{fontSize:10}} />
            <Tooltip formatter={fmtFull} />
            <Legend wrapperStyle={{fontSize:10}} />
            <Bar dataKey="2018/19" fill="#f59e0b" opacity={0.6} radius={[4,4,0,0]} />
            <Bar dataKey="2024/25" fill="#ef4444" radius={[4,4,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white rounded-xl p-4 shadow-sm border">
        <h3 className="text-sm font-bold mb-3">EU 주요 6개국 지수 추이 (2018/19=100)</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={indexedEU}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="year" tick={{fontSize:10}} />
            <YAxis tick={{fontSize:10}} domain={[0,120]} />
            <Tooltip />
            <Legend wrapperStyle={{fontSize:10}} formatter={shortName} />
            <ReferenceLine y={100} stroke="#999" strokeDasharray="3 3" />
            <ReferenceLine x="2020/21" stroke="#ef4444" strokeDasharray="5 5" />
            {euTop.slice(0,6).map((c,i) => (
              <Line key={c} type="monotone" dataKey={c} stroke={palette[i]} strokeWidth={2} dot={{r:3}} />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-amber-50 rounded-xl p-4 border border-amber-200">
        <h3 className="text-sm font-bold text-amber-800 mb-2">📊 주요 인사이트</h3>
        <ul className="text-xs text-amber-900 space-y-1.5 list-disc pl-4">
          <li>EU 유학생은 2020/21 → 2021/22 사이 <strong>-21.4%</strong> 급감하며, 브렉시트 전환기간 종료 후 본격적인 영향이 나타남</li>
          <li>2018/19 대비 2024/25 EU 유학생 수는 <strong>146,725명 → 63,600명으로 56.7% 감소</strong></li>
          <li>전체 유학생 대비 EU 비중은 29.6% → 9.3%로 급격히 하락</li>
          <li>루마니아(-75.3%), 불가리아(-84.3%), 폴란드(-72.3%) 등 동유럽 국가의 감소폭이 가장 큼</li>
          <li>아일랜드는 유일하게 비교적 안정적 수준을 유지 (9,730 → 9,800명, +0.7%)</li>
          <li>EU 감소분을 아시아(인도, 중국, 파키스탄, 나이지리아)가 대체하며 총 유학생 수는 오히려 증가</li>
          <li>2023/24부터는 전체 유학생도 감소세로 전환, 이는 영국 정부의 비자 정책 강화 영향으로 분석</li>
        </ul>
      </div>
    </div>
  );
};

const CovidPage = () => {
  const periods = [
    {label: "Pre-COVID\n(2018/19)", year: "2018/19", idx: 0},
    {label: "Pre-COVID\n(2019/20)", year: "2019/20", idx: 1},
    {label: "During COVID\n(2020/21)", year: "2020/21", idx: 2},
    {label: "Post-COVID\n(2021/22)", year: "2021/22", idx: 3},
    {label: "Post-COVID\n(2022/23)", year: "2022/23", idx: 4},
  ];

  const compareData = DATA.regions.map(r => {
    const pre = DATA.region_year_data[1][r];
    const during = DATA.region_year_data[2][r];
    const post = DATA.region_year_data[3][r];
    return {
      name: r,
      "Pre-COVID (19/20)": pre,
      "During COVID (20/21)": during,
      "Post-COVID (21/22)": post,
      covidChange: ((during - pre) / pre * 100).toFixed(1),
      recoveryChange: ((post - during) / during * 100).toFixed(1)
    };
  });

  const topCountryCompare = ["India","China","Nigeria","Pakistan","United States","Malaysia","France","Germany"].map(c => ({
    name: shortName(c),
    "2019/20": DATA.country_year_data[1][c],
    "2020/21": DATA.country_year_data[2][c],
    "2021/22": DATA.country_year_data[3][c],
    change: (((DATA.country_year_data[2][c] - DATA.country_year_data[1][c]) / DATA.country_year_data[1][c]) * 100).toFixed(1)
  }));

  const indexData = DATA.region_year_data.slice(0,5).map((d,i) => {
    const row = {year: d.year};
    ["Asia","European Union","Africa","North America","Middle East"].forEach(r => {
      row[r] = ((d[r] / DATA.region_year_data[1][r]) * 100).toFixed(1) * 1;
    });
    row.Total = ((d.Total / DATA.region_year_data[1].Total) * 100).toFixed(1) * 1;
    return row;
  });

  const onlineEffect = DATA.region_year_data.slice(0,5).map(d => ({
    year: d.year,
    Total: d.Total,
    Asia: d.Asia,
    "North America": d["North America"],
    "South America": d["South America"],
    Australasia: d.Australasia
  }));

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-red-50 to-blue-50 rounded-xl p-4 border">
        <h2 className="text-lg font-bold text-gray-800">🦠 코로나19 전후 유학생 현황 분석</h2>
        <p className="text-xs text-gray-600 mt-1">팬데믹 시기(2020/21학년도) 전후의 유학생 유입 패턴 변화 — 온라인 수업 전환과 국경 통제의 영향</p>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <MetricCard title="Pre-COVID (19/20)" value={fmtFull(554375)} color="green" />
        <MetricCard title="During COVID (20/21)" value={fmtFull(600190)} sub="오히려 +8.3% 증가" color="amber" />
        <MetricCard title="Post-COVID (21/22)" value={fmtFull(675200)} sub="+12.5% 급반등" color="blue" />
        <MetricCard title="Peak (22/23)" value={fmtFull(758865)} sub="역대 최대치 도달" color="purple" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl p-4 shadow-sm border">
          <h3 className="text-sm font-bold mb-3">코로나 전후 지역별 비교</h3>
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={compareData.filter(d=>d.name!=="Australasia"&&d.name!=="South America")} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis type="number" tickFormatter={fmt} tick={{fontSize:10}} />
              <YAxis type="category" dataKey="name" tick={{fontSize:10}} width={100} />
              <Tooltip formatter={fmtFull} />
              <Legend wrapperStyle={{fontSize:10}} />
              <Bar dataKey="Pre-COVID (19/20)" fill="#10b981" opacity={0.7} />
              <Bar dataKey="During COVID (20/21)" fill="#f59e0b" opacity={0.7} />
              <Bar dataKey="Post-COVID (21/22)" fill="#3b82f6" opacity={0.7} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border">
          <h3 className="text-sm font-bold mb-3">2019/20=100 기준 지수 변화</h3>
          <ResponsiveContainer width="100%" height={320}>
            <LineChart data={indexData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="year" tick={{fontSize:10}} />
              <YAxis tick={{fontSize:10}} domain={[70,160]} />
              <Tooltip />
              <Legend wrapperStyle={{fontSize:10}} />
              <ReferenceLine y={100} stroke="#999" strokeDasharray="3 3" />
              <ReferenceLine x="2020/21" stroke="#ef4444" strokeDasharray="5 5" label={{value:"COVID", fontSize:9, fill:"#ef4444"}} />
              <Line type="monotone" dataKey="Total" stroke="#111" strokeWidth={3} dot={{r:4}} name="전체" />
              <Line type="monotone" dataKey="Asia" stroke="#3b82f6" strokeWidth={2} dot={{r:3}} />
              <Line type="monotone" dataKey="European Union" stroke="#f59e0b" strokeWidth={2} dot={{r:3}} name="EU" />
              <Line type="monotone" dataKey="Africa" stroke="#10b981" strokeWidth={2} dot={{r:3}} />
              <Line type="monotone" dataKey="North America" stroke="#ef4444" strokeWidth={2} dot={{r:3}} name="N. America" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-xl p-4 shadow-sm border">
        <h3 className="text-sm font-bold mb-3">주요 국가별 코로나 전후 비교</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={topCountryCompare}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="name" tick={{fontSize:10}} />
            <YAxis tickFormatter={fmt} tick={{fontSize:10}} />
            <Tooltip formatter={fmtFull} />
            <Legend wrapperStyle={{fontSize:10}} />
            <Bar dataKey="2019/20" fill="#10b981" opacity={0.6} name="Pre-COVID" />
            <Bar dataKey="2020/21" fill="#f59e0b" opacity={0.6} name="During COVID" />
            <Bar dataKey="2021/22" fill="#3b82f6" opacity={0.6} name="Post-COVID" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white rounded-xl p-4 shadow-sm border">
        <h3 className="text-sm font-bold mb-3">물리적 이동이 제한된 지역의 변화</h3>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={onlineEffect}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="year" tick={{fontSize:10}} />
            <YAxis tickFormatter={fmt} tick={{fontSize:10}} />
            <Tooltip formatter={fmtFull} />
            <Legend wrapperStyle={{fontSize:10}} />
            <ReferenceLine x="2020/21" stroke="#ef4444" strokeDasharray="5 5" />
            <Line type="monotone" dataKey="North America" stroke="#ef4444" strokeWidth={2} dot={{r:3}} />
            <Line type="monotone" dataKey="South America" stroke="#06b6d4" strokeWidth={2} />
            <Line type="monotone" dataKey="Australasia" stroke="#ec4899" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
        <h3 className="text-sm font-bold text-blue-800 mb-2">📊 주요 인사이트</h3>
        <ul className="text-xs text-blue-900 space-y-1.5 list-disc pl-4">
          <li>코로나에도 불구하고 전체 유학생 수는 2020/21에 <strong>+8.3% 증가</strong> — 온라인 수업 전환으로 물리적 이동 없이도 등록 유지</li>
          <li>아시아 유학생(특히 인도)이 코로나 기간에도 <strong>+11.4% 증가</strong>하며 전체 성장을 견인</li>
          <li>인도는 2019/20(54,530) → 2020/21(82,200)으로 <strong>+50.7% 급증</strong>, 코로나와 무관하게 영국 유학 수요가 폭발적으로 증가</li>
          <li>반면 북미(-6.2%), 남미(-11.7%), 오세아니아(-7.5%)는 코로나 기간 감소 — 물리적 이동이 필요한 단기 교환 프로그램 의존도 높은 지역</li>
          <li>중국은 코로나 기간에도 <strong>상대적으로 안정적</strong>(142,140 → 143,825, +1.2%), 학위 과정 등록 비중이 높아 중도 포기율이 낮았음</li>
          <li>코로나 이후(2021/22~2022/23) <strong>"보복적 유학 수요"</strong>가 나타나며 역대 최대치(758,865명) 기록</li>
          <li>코로나의 영향보다 브렉시트의 구조적 영향이 더 지속적으로 EU 유학생 감소에 기여</li>
        </ul>
      </div>
    </div>
  );
};

// --- MAIN APP ---
const PAGES = [
  {id: "overview", label: "📊 개요", icon: "📊"},
  {id: "region", label: "🌍 지역별", icon: "🌍"},
  {id: "country", label: "🏳️ 국가별", icon: "🏳️"},
  {id: "university", label: "🎓 대학별", icon: "🎓"},
  {id: "brexit", label: "🇬🇧 브렉시트", icon: "🇬🇧"},
  {id: "covid", label: "🦠 코로나", icon: "🦠"},
];

export default function App() {
  const [page, setPage] = useState("overview");

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b shadow-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-3 py-3">
          <h1 className="text-base font-bold text-gray-800">🇬🇧 영국 유학생 현황 대시보드</h1>
          <p className="text-xs text-gray-500">HESA 데이터 기반 · 2018/19 ~ 2024/25 학년도</p>
          <div className="flex gap-1 mt-2 overflow-x-auto pb-1">
            {PAGES.map(p => (
              <button key={p.id} onClick={() => setPage(p.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all
                  ${page===p.id ? "bg-blue-600 text-white shadow-md" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-3 py-4">
        {page === "overview" && <OverviewPage />}
        {page === "region" && <RegionPage />}
        {page === "country" && <CountryPage />}
        {page === "university" && <UniversityPage />}
        {page === "brexit" && <BrexitPage />}
        {page === "covid" && <CovidPage />}
      </div>

      <div className="text-center py-3 text-xs text-gray-400">
        데이터 출처: HESA (Higher Education Statistics Agency) · Table 28: Non-UK students by HE provider and country
      </div>
    </div>
  );
}
