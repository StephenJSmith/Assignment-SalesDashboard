import { InMemoryDbService } from 'angular-in-memory-web-api';

export class InMemoryTestData  implements InMemoryDbService {
  createDb() {
    const categories = [
        { code: "AUT", name: "Automotive" },
        { code: "BKS", name: "Books" },
        { code: "CLT", name: "Clothing" },
        { code: "ELE", name: "Electronics" },
        { code: "FUR", name: "Furniture" },
        { code: "HOM", name: "Home" },
        { code: "SPR", name: "Sports" },
        { code: "TOY", name: "Toys" },
    ];

    const salesSummaries = [
    {
        "name": "Thomas Gomez",
        "region": "Central",
        "total_sales": 12222.0,
        "monthly_breakdown": {
            "Jan": 534.0,
            "Feb": 566.0,
            "Mar": 1265.0,
            "Apr": 1552.0,
            "May": 1610.0,
            "Jun": 841.0,
            "Jul": 815.0,
            "Aug": 537.0,
            "Sep": 967.0,
            "Oct": 1140.0,
            "Nov": 761.0,
            "Dec": 1634.0
        },
        "categories": [
            "AUT",
            "HOM",
            "ELE"
        ]
    },
    {
        "name": "Jennifer Mooney",
        "region": "Central",
        "total_sales": 12563.0,
        "monthly_breakdown": {
            "Jan": 871.0,
            "Feb": 1147.0,
            "Mar": 613.0,
            "Apr": 699.0,
            "May": 855.0,
            "Jun": 831.0,
            "Jul": 1358.0,
            "Aug": 705.0,
            "Sep": 1241.0,
            "Oct": 1846.0,
            "Nov": 768.0,
            "Dec": 1629.0
        },
        "categories": [
            "SPR",
            "AUT"
        ]
    },
    {
        "name": "Sharon Small",
        "region": "Central",
        "total_sales": 18414.0,
        "monthly_breakdown": {
            "Jan": 1878.0,
            "Feb": 1072.0,
            "Mar": 1877.0,
            "Apr": 1067.0,
            "May": 1770.0,
            "Jun": 1231.0,
            "Jul": 1274.0,
            "Aug": 1873.0,
            "Sep": 1926.0,
            "Oct": 669.0,
            "Nov": 1810.0,
            "Dec": 1967.0
        },
        "categories": [
            "BKS",
            "AUT",
            "SPR",
            "ELE"
        ]
    },
    {
        "name": "Mary Harper",
        "region": "West",
        "total_sales": 15302.0,
        "monthly_breakdown": {
            "Jan": 759.0,
            "Feb": 900.0,
            "Mar": 866.0,
            "Apr": 1164.0,
            "May": 1446.0,
            "Jun": 1934.0,
            "Jul": 707.0,
            "Aug": 658.0,
            "Sep": 1251.0,
            "Oct": 1768.0,
            "Nov": 1954.0,
            "Dec": 1895.0
        },
        "categories": [
            "SPR",
            "HOM",
            "TOY",
            "AUT",
            "FUR"
        ]
    },
    {
        "name": "Brooke Vincent",
        "region": "South",
        "total_sales": 17462.0,
        "monthly_breakdown": {
            "Jan": 1857.0,
            "Feb": 1058.0,
            "Mar": 1804.0,
            "Apr": 1894.0,
            "May": 1771.0,
            "Jun": 1547.0,
            "Jul": 1403.0,
            "Aug": 1039.0,
            "Sep": 630.0,
            "Oct": 1495.0,
            "Nov": 1577.0,
            "Dec": 1387.0
        },
        "categories": [
            "SPR",
            "BKS",
            "HOM",
            "TOY"
        ]
    },
    {
        "name": "Kenneth Hall",
        "region": "South",
        "total_sales": 14459.0,
        "monthly_breakdown": {
            "Jan": 983.0,
            "Feb": 1743.0,
            "Mar": 991.0,
            "Apr": 1623.0,
            "May": 1663.0,
            "Jun": 1662.0,
            "Jul": 752.0,
            "Aug": 902.0,
            "Sep": 607.0,
            "Oct": 1195.0,
            "Nov": 523.0,
            "Dec": 1815.0
        },
        "categories": [
            "HOM",
            "SPR",
            "ELE",
            "AUT"
        ]
    },
    {
        "name": "Sarah Ramsey",
        "region": "West",
        "total_sales": 14655.0,
        "monthly_breakdown": {
            "Jan": 1204.0,
            "Feb": 898.0,
            "Mar": 1703.0,
            "Apr": 934.0,
            "May": 1407.0,
            "Jun": 901.0,
            "Jul": 1207.0,
            "Aug": 716.0,
            "Sep": 1350.0,
            "Oct": 1486.0,
            "Nov": 1175.0,
            "Dec": 1674.0
        },
        "categories": [
            "BKS"
        ]
    },
    {
        "name": "Chad Chang",
        "region": "Central",
        "total_sales": 17057.0,
        "monthly_breakdown": {
            "Jan": 1359.0,
            "Feb": 1151.0,
            "Mar": 1445.0,
            "Apr": 1705.0,
            "May": 650.0,
            "Jun": 1834.0,
            "Jul": 883.0,
            "Aug": 1112.0,
            "Sep": 1524.0,
            "Oct": 1751.0,
            "Nov": 1877.0,
            "Dec": 1766.0
        },
        "categories": [
            "TOY",
            "AUT"
        ]
    },
    {
        "name": "John Ramirez",
        "region": "South",
        "total_sales": 16162.0,
        "monthly_breakdown": {
            "Jan": 790.0,
            "Feb": 1255.0,
            "Mar": 770.0,
            "Apr": 700.0,
            "May": 1425.0,
            "Jun": 1949.0,
            "Jul": 1394.0,
            "Aug": 1741.0,
            "Sep": 1193.0,
            "Oct": 1450.0,
            "Nov": 1955.0,
            "Dec": 1540.0
        },
        "categories": [
            "CLT",
            "FUR"
        ]
    },
    {
        "name": "Andrew Harris",
        "region": "Central",
        "total_sales": 12165.0,
        "monthly_breakdown": {
            "Jan": 532.0,
            "Feb": 1236.0,
            "Mar": 907.0,
            "Apr": 838.0,
            "May": 1861.0,
            "Jun": 792.0,
            "Jul": 1156.0,
            "Aug": 961.0,
            "Sep": 1010.0,
            "Oct": 632.0,
            "Nov": 1119.0,
            "Dec": 1121.0
        },
        "categories": [
            "BKS",
            "TOY"
        ]
    },
    {
        "name": "Melissa Cobb",
        "region": "Central",
        "total_sales": 15261.0,
        "monthly_breakdown": {
            "Jan": 1208.0,
            "Feb": 779.0,
            "Mar": 865.0,
            "Apr": 1819.0,
            "May": 1372.0,
            "Jun": 1504.0,
            "Jul": 811.0,
            "Aug": 869.0,
            "Sep": 1105.0,
            "Oct": 1204.0,
            "Nov": 1946.0,
            "Dec": 1779.0
        },
        "categories": [
            "BKS",
            "FUR"
        ]
    },
    {
        "name": "Nathan Wade",
        "region": "East",
        "total_sales": 16328.0,
        "monthly_breakdown": {
            "Jan": 854.0,
            "Feb": 1561.0,
            "Mar": 1152.0,
            "Apr": 1551.0,
            "May": 1780.0,
            "Jun": 1262.0,
            "Jul": 1024.0,
            "Aug": 797.0,
            "Sep": 1809.0,
            "Oct": 1929.0,
            "Nov": 822.0,
            "Dec": 1787.0
        },
        "categories": [
            "HOM"
        ]
    },
    {
        "name": "Jacob Gonzalez",
        "region": "East",
        "total_sales": 14344.0,
        "monthly_breakdown": {
            "Jan": 1860.0,
            "Feb": 1146.0,
            "Mar": 1328.0,
            "Apr": 817.0,
            "May": 1953.0,
            "Jun": 538.0,
            "Jul": 1582.0,
            "Aug": 667.0,
            "Sep": 1034.0,
            "Oct": 734.0,
            "Nov": 1818.0,
            "Dec": 867.0
        },
        "categories": [
            "FUR"
        ]
    },
    {
        "name": "Diana Sullivan",
        "region": "North",
        "total_sales": 14001.0,
        "monthly_breakdown": {
            "Jan": 917.0,
            "Feb": 1142.0,
            "Mar": 1730.0,
            "Apr": 1665.0,
            "May": 1436.0,
            "Jun": 1066.0,
            "Jul": 815.0,
            "Aug": 1071.0,
            "Sep": 995.0,
            "Oct": 1045.0,
            "Nov": 1204.0,
            "Dec": 915.0
        },
        "categories": [
            "FUR",
            "CLT"
        ]
    },
    {
        "name": "Dakota Bush",
        "region": "Central",
        "total_sales": 16577.0,
        "monthly_breakdown": {
            "Jan": 962.0,
            "Feb": 1056.0,
            "Mar": 1668.0,
            "Apr": 1212.0,
            "May": 1832.0,
            "Jun": 1601.0,
            "Jul": 1359.0,
            "Aug": 1334.0,
            "Sep": 1760.0,
            "Oct": 770.0,
            "Nov": 1222.0,
            "Dec": 1801.0
        },
        "categories": [
            "CLT",
            "ELE",
            "AUT"
        ]
    },
    {
        "name": "Julie Garcia",
        "region": "Central",
        "total_sales": 14062.0,
        "monthly_breakdown": {
            "Jan": 1572.0,
            "Feb": 1585.0,
            "Mar": 698.0,
            "Apr": 807.0,
            "May": 1333.0,
            "Jun": 1207.0,
            "Jul": 960.0,
            "Aug": 1203.0,
            "Sep": 649.0,
            "Oct": 1204.0,
            "Nov": 1200.0,
            "Dec": 1644.0
        },
        "categories": [
            "AUT",
            "SPR"
        ]
    },
    {
        "name": "Nancy Edwards",
        "region": "East",
        "total_sales": 14073.0,
        "monthly_breakdown": {
            "Jan": 525.0,
            "Feb": 768.0,
            "Mar": 1363.0,
            "Apr": 1504.0,
            "May": 1444.0,
            "Jun": 1330.0,
            "Jul": 1195.0,
            "Aug": 1181.0,
            "Sep": 1347.0,
            "Oct": 669.0,
            "Nov": 962.0,
            "Dec": 1785.0
        },
        "categories": [
            "SPR",
            "FUR",
            "HOM"
        ]
    },
    {
        "name": "April Anderson",
        "region": "South",
        "total_sales": 15114.0,
        "monthly_breakdown": {
            "Jan": 577.0,
            "Feb": 1640.0,
            "Mar": 937.0,
            "Apr": 1458.0,
            "May": 794.0,
            "Jun": 1352.0,
            "Jul": 1943.0,
            "Aug": 1927.0,
            "Sep": 1512.0,
            "Oct": 1785.0,
            "Nov": 665.0,
            "Dec": 524.0
        },
        "categories": [
            "AUT",
            "HOM",
            "TOY",
            "SPR"
        ]
    },
    {
        "name": "Michael Brown",
        "region": "South",
        "total_sales": 15649.0,
        "monthly_breakdown": {
            "Jan": 577.0,
            "Feb": 1505.0,
            "Mar": 1381.0,
            "Apr": 1880.0,
            "May": 1189.0,
            "Jun": 1872.0,
            "Jul": 880.0,
            "Aug": 1776.0,
            "Sep": 1574.0,
            "Oct": 1050.0,
            "Nov": 1178.0,
            "Dec": 787.0
        },
        "categories": [
            "ELE"
        ]
    },
    {
        "name": "Mitchell Lewis",
        "region": "South",
        "total_sales": 14984.0,
        "monthly_breakdown": {
            "Jan": 1437.0,
            "Feb": 1540.0,
            "Mar": 1847.0,
            "Apr": 620.0,
            "May": 952.0,
            "Jun": 1820.0,
            "Jul": 584.0,
            "Aug": 1400.0,
            "Sep": 1970.0,
            "Oct": 1284.0,
            "Nov": 604.0,
            "Dec": 926.0
        },
        "categories": [
            "HOM",
            "AUT"
        ]
    },
    {
        "name": "Christopher Bailey",
        "region": "Central",
        "total_sales": 14196.0,
        "monthly_breakdown": {
            "Jan": 1966.0,
            "Feb": 563.0,
            "Mar": 1411.0,
            "Apr": 1959.0,
            "May": 990.0,
            "Jun": 1443.0,
            "Jul": 1249.0,
            "Aug": 1965.0,
            "Sep": 682.0,
            "Oct": 651.0,
            "Nov": 500.0,
            "Dec": 817.0
        },
        "categories": [
            "AUT",
            "BKS"
        ]
    },
    {
        "name": "Mitchell Lee",
        "region": "West",
        "total_sales": 16035.0,
        "monthly_breakdown": {
            "Jan": 1692.0,
            "Feb": 1130.0,
            "Mar": 1122.0,
            "Apr": 1852.0,
            "May": 746.0,
            "Jun": 1592.0,
            "Jul": 1622.0,
            "Aug": 955.0,
            "Sep": 1578.0,
            "Oct": 995.0,
            "Nov": 754.0,
            "Dec": 1997.0
        },
        "categories": [
            "SPR",
            "BKS",
            "FUR",
            "AUT"
        ]
    },
    {
        "name": "Ms. Amanda Henry",
        "region": "South",
        "total_sales": 13131.0,
        "monthly_breakdown": {
            "Jan": 1983.0,
            "Feb": 1067.0,
            "Mar": 1100.0,
            "Apr": 668.0,
            "May": 910.0,
            "Jun": 1085.0,
            "Jul": 1327.0,
            "Aug": 1357.0,
            "Sep": 1597.0,
            "Oct": 749.0,
            "Nov": 697.0,
            "Dec": 591.0
        },
        "categories": [
            "SPR"
        ]
    },
    {
        "name": "James King",
        "region": "Central",
        "total_sales": 11684.0,
        "monthly_breakdown": {
            "Jan": 1270.0,
            "Feb": 1430.0,
            "Mar": 531.0,
            "Apr": 680.0,
            "May": 1084.0,
            "Jun": 1001.0,
            "Jul": 558.0,
            "Aug": 522.0,
            "Sep": 1103.0,
            "Oct": 1040.0,
            "Nov": 1228.0,
            "Dec": 1237.0
        },
        "categories": [
            "HOM",
            "BKS",
            "TOY"
        ]
    },
    {
        "name": "Bryan Jimenez",
        "region": "Central",
        "total_sales": 13582.0,
        "monthly_breakdown": {
            "Jan": 970.0,
            "Feb": 1338.0,
            "Mar": 886.0,
            "Apr": 792.0,
            "May": 1248.0,
            "Jun": 1857.0,
            "Jul": 937.0,
            "Aug": 1197.0,
            "Sep": 752.0,
            "Oct": 1140.0,
            "Nov": 1746.0,
            "Dec": 719.0
        },
        "categories": [
            "SPR"
        ]
    },
    {
        "name": "Amanda Hamilton",
        "region": "West",
        "total_sales": 17807.0,
        "monthly_breakdown": {
            "Jan": 1869.0,
            "Feb": 1669.0,
            "Mar": 1419.0,
            "Apr": 1253.0,
            "May": 1726.0,
            "Jun": 1929.0,
            "Jul": 509.0,
            "Aug": 1970.0,
            "Sep": 1689.0,
            "Oct": 1707.0,
            "Nov": 1036.0,
            "Dec": 1031.0
        },
        "categories": [
            "ELE",
            "BKS",
            "CLT",
            "TOY"
        ]
    },
    {
        "name": "Victoria Guerra",
        "region": "South",
        "total_sales": 16633.0,
        "monthly_breakdown": {
            "Jan": 1631.0,
            "Feb": 1367.0,
            "Mar": 1492.0,
            "Apr": 1530.0,
            "May": 1705.0,
            "Jun": 1905.0,
            "Jul": 1548.0,
            "Aug": 1176.0,
            "Sep": 739.0,
            "Oct": 1134.0,
            "Nov": 1785.0,
            "Dec": 621.0
        },
        "categories": [
            "HOM",
            "FUR",
            "SPR",
            "BKS",
            "ELE"
        ]
    },
    {
        "name": "Ashley Page",
        "region": "Central",
        "total_sales": 16084.0,
        "monthly_breakdown": {
            "Jan": 1731.0,
            "Feb": 1349.0,
            "Mar": 1895.0,
            "Apr": 885.0,
            "May": 1940.0,
            "Jun": 1567.0,
            "Jul": 694.0,
            "Aug": 640.0,
            "Sep": 1222.0,
            "Oct": 841.0,
            "Nov": 1412.0,
            "Dec": 1908.0
        },
        "categories": [
            "AUT",
            "TOY",
            "ELE",
            "FUR"
        ]
    },
    {
        "name": "Jacob Smith",
        "region": "North",
        "total_sales": 15248.0,
        "monthly_breakdown": {
            "Jan": 1338.0,
            "Feb": 704.0,
            "Mar": 997.0,
            "Apr": 1744.0,
            "May": 1515.0,
            "Jun": 1674.0,
            "Jul": 936.0,
            "Aug": 1534.0,
            "Sep": 830.0,
            "Oct": 1520.0,
            "Nov": 1457.0,
            "Dec": 999.0
        },
        "categories": [
            "ELE"
        ]
    },
    {
        "name": "Mark Guerrero",
        "region": "South",
        "total_sales": 13911.0,
        "monthly_breakdown": {
            "Jan": 1319.0,
            "Feb": 1711.0,
            "Mar": 1789.0,
            "Apr": 979.0,
            "May": 1574.0,
            "Jun": 1353.0,
            "Jul": 622.0,
            "Aug": 1177.0,
            "Sep": 566.0,
            "Oct": 1022.0,
            "Nov": 830.0,
            "Dec": 969.0
        },
        "categories": [
            "SPR",
            "ELE",
            "AUT"
        ]
    },
    {
        "name": "Shawn Parker",
        "region": "West",
        "total_sales": 15723.0,
        "monthly_breakdown": {
            "Jan": 1604.0,
            "Feb": 942.0,
            "Mar": 1583.0,
            "Apr": 1403.0,
            "May": 1742.0,
            "Jun": 943.0,
            "Jul": 1341.0,
            "Aug": 746.0,
            "Sep": 600.0,
            "Oct": 1926.0,
            "Nov": 904.0,
            "Dec": 1989.0
        },
        "categories": [
            "TOY",
            "ELE",
            "HOM"
        ]
    },
    {
        "name": "Katelyn Townsend",
        "region": "South",
        "total_sales": 17601.0,
        "monthly_breakdown": {
            "Jan": 1465.0,
            "Feb": 1385.0,
            "Mar": 1331.0,
            "Apr": 1705.0,
            "May": 1868.0,
            "Jun": 1754.0,
            "Jul": 960.0,
            "Aug": 857.0,
            "Sep": 1453.0,
            "Oct": 1202.0,
            "Nov": 1840.0,
            "Dec": 1781.0
        },
        "categories": [
            "FUR",
            "AUT",
            "ELE",
            "TOY",
            "SPR"
        ]
    },
    {
        "name": "Ernest Rodgers",
        "region": "Central",
        "total_sales": 13311.0,
        "monthly_breakdown": {
            "Jan": 526.0,
            "Feb": 1643.0,
            "Mar": 739.0,
            "Apr": 897.0,
            "May": 1797.0,
            "Jun": 1012.0,
            "Jul": 842.0,
            "Aug": 1169.0,
            "Sep": 810.0,
            "Oct": 1364.0,
            "Nov": 1238.0,
            "Dec": 1274.0
        },
        "categories": [
            "TOY",
            "FUR",
            "CLT",
            "BKS",
            "SPR"
        ]
    },
    {
        "name": "Erika Sanchez",
        "region": "East",
        "total_sales": 14927.0,
        "monthly_breakdown": {
            "Jan": 1578.0,
            "Feb": 1713.0,
            "Mar": 1336.0,
            "Apr": 574.0,
            "May": 1855.0,
            "Jun": 514.0,
            "Jul": 603.0,
            "Aug": 1671.0,
            "Sep": 1700.0,
            "Oct": 1275.0,
            "Nov": 1106.0,
            "Dec": 1002.0
        },
        "categories": [
            "AUT",
            "FUR",
            "HOM",
            "TOY",
            "CLT"
        ]
    },
    {
        "name": "Suzanne Lloyd",
        "region": "East",
        "total_sales": 14780.0,
        "monthly_breakdown": {
            "Jan": 1205.0,
            "Feb": 828.0,
            "Mar": 1294.0,
            "Apr": 1244.0,
            "May": 726.0,
            "Jun": 757.0,
            "Jul": 1884.0,
            "Aug": 531.0,
            "Sep": 1288.0,
            "Oct": 1822.0,
            "Nov": 1646.0,
            "Dec": 1555.0
        },
        "categories": [
            "AUT",
            "FUR",
            "HOM",
            "ELE",
            "SPR"
        ]
    },
    {
        "name": "Cindy Johnson",
        "region": "South",
        "total_sales": 15645.0,
        "monthly_breakdown": {
            "Jan": 1913.0,
            "Feb": 822.0,
            "Mar": 1118.0,
            "Apr": 1171.0,
            "May": 1812.0,
            "Jun": 986.0,
            "Jul": 1893.0,
            "Aug": 1563.0,
            "Sep": 1205.0,
            "Oct": 764.0,
            "Nov": 1278.0,
            "Dec": 1120.0
        },
        "categories": [
            "BKS",
            "TOY",
            "FUR",
            "ELE"
        ]
    },
    {
        "name": "Tina Jacobson",
        "region": "Central",
        "total_sales": 15830.0,
        "monthly_breakdown": {
            "Jan": 853.0,
            "Feb": 525.0,
            "Mar": 1843.0,
            "Apr": 1844.0,
            "May": 875.0,
            "Jun": 1497.0,
            "Jul": 1732.0,
            "Aug": 596.0,
            "Sep": 1953.0,
            "Oct": 1140.0,
            "Nov": 1243.0,
            "Dec": 1729.0
        },
        "categories": [
            "TOY"
        ]
    },
    {
        "name": "Steven Davis",
        "region": "South",
        "total_sales": 15339.0,
        "monthly_breakdown": {
            "Jan": 1395.0,
            "Feb": 616.0,
            "Mar": 1136.0,
            "Apr": 543.0,
            "May": 1677.0,
            "Jun": 1593.0,
            "Jul": 1309.0,
            "Aug": 1090.0,
            "Sep": 1825.0,
            "Oct": 1938.0,
            "Nov": 1676.0,
            "Dec": 541.0
        },
        "categories": [
            "ELE",
            "FUR",
            "BKS"
        ]
    },
    {
        "name": "Sabrina Fox",
        "region": "East",
        "total_sales": 17163.0,
        "monthly_breakdown": {
            "Jan": 1446.0,
            "Feb": 1402.0,
            "Mar": 1448.0,
            "Apr": 915.0,
            "May": 867.0,
            "Jun": 1986.0,
            "Jul": 1276.0,
            "Aug": 1146.0,
            "Sep": 1935.0,
            "Oct": 1707.0,
            "Nov": 1322.0,
            "Dec": 1713.0
        },
        "categories": [
            "CLT",
            "FUR",
            "AUT",
            "BKS"
        ]
    },
    {
        "name": "Cathy Rodriguez",
        "region": "East",
        "total_sales": 13282.0,
        "monthly_breakdown": {
            "Jan": 831.0,
            "Feb": 535.0,
            "Mar": 1570.0,
            "Apr": 1045.0,
            "May": 947.0,
            "Jun": 1933.0,
            "Jul": 1064.0,
            "Aug": 829.0,
            "Sep": 784.0,
            "Oct": 1268.0,
            "Nov": 669.0,
            "Dec": 1807.0
        },
        "categories": [
            "ELE",
            "HOM",
            "CLT"
        ]
    },
    {
        "name": "Cody Maxwell",
        "region": "Central",
        "total_sales": 12525.0,
        "monthly_breakdown": {
            "Jan": 633.0,
            "Feb": 1254.0,
            "Mar": 726.0,
            "Apr": 588.0,
            "May": 1313.0,
            "Jun": 710.0,
            "Jul": 940.0,
            "Aug": 1499.0,
            "Sep": 1115.0,
            "Oct": 1472.0,
            "Nov": 1466.0,
            "Dec": 809.0
        },
        "categories": [
            "HOM",
            "CLT"
        ]
    },
    {
        "name": "Joshua Wilson",
        "region": "Central",
        "total_sales": 13553.0,
        "monthly_breakdown": {
            "Jan": 837.0,
            "Feb": 936.0,
            "Mar": 1121.0,
            "Apr": 1643.0,
            "May": 548.0,
            "Jun": 1601.0,
            "Jul": 1408.0,
            "Aug": 1774.0,
            "Sep": 893.0,
            "Oct": 564.0,
            "Nov": 1688.0,
            "Dec": 540.0
        },
        "categories": [
            "TOY",
            "ELE",
            "AUT",
            "HOM"
        ]
    },
    {
        "name": "Stephen Elliott",
        "region": "East",
        "total_sales": 15247.0,
        "monthly_breakdown": {
            "Jan": 1555.0,
            "Feb": 591.0,
            "Mar": 904.0,
            "Apr": 1991.0,
            "May": 796.0,
            "Jun": 1868.0,
            "Jul": 1922.0,
            "Aug": 1137.0,
            "Sep": 1346.0,
            "Oct": 898.0,
            "Nov": 700.0,
            "Dec": 1539.0
        },
        "categories": [
            "FUR",
            "BKS",
            "AUT"
        ]
    },
    {
        "name": "Danielle Holmes",
        "region": "Central",
        "total_sales": 13079.0,
        "monthly_breakdown": {
            "Jan": 789.0,
            "Feb": 778.0,
            "Mar": 1491.0,
            "Apr": 1257.0,
            "May": 1285.0,
            "Jun": 1204.0,
            "Jul": 1339.0,
            "Aug": 530.0,
            "Sep": 1342.0,
            "Oct": 685.0,
            "Nov": 566.0,
            "Dec": 1813.0
        },
        "categories": [
            "HOM",
            "SPR",
            "BKS"
        ]
    },
    {
        "name": "Allen Anderson",
        "region": "East",
        "total_sales": 15224.0,
        "monthly_breakdown": {
            "Jan": 1150.0,
            "Feb": 818.0,
            "Mar": 1503.0,
            "Apr": 865.0,
            "May": 1832.0,
            "Jun": 1327.0,
            "Jul": 1951.0,
            "Aug": 559.0,
            "Sep": 1183.0,
            "Oct": 1217.0,
            "Nov": 1034.0,
            "Dec": 1785.0
        },
        "categories": [
            "SPR",
            "HOM",
            "TOY",
            "CLT",
            "AUT"
        ]
    },
    {
        "name": "Paige Chandler",
        "region": "West",
        "total_sales": 15025.0,
        "monthly_breakdown": {
            "Jan": 1030.0,
            "Feb": 1618.0,
            "Mar": 832.0,
            "Apr": 997.0,
            "May": 1146.0,
            "Jun": 1618.0,
            "Jul": 1239.0,
            "Aug": 1719.0,
            "Sep": 1617.0,
            "Oct": 892.0,
            "Nov": 519.0,
            "Dec": 1798.0
        },
        "categories": [
            "FUR",
            "SPR",
            "ELE",
            "BKS"
        ]
    },
    {
        "name": "Elizabeth Long",
        "region": "West",
        "total_sales": 16996.0,
        "monthly_breakdown": {
            "Jan": 1657.0,
            "Feb": 1167.0,
            "Mar": 1726.0,
            "Apr": 1096.0,
            "May": 1850.0,
            "Jun": 859.0,
            "Jul": 1922.0,
            "Aug": 1044.0,
            "Sep": 1604.0,
            "Oct": 1846.0,
            "Nov": 1607.0,
            "Dec": 618.0
        },
        "categories": [
            "BKS",
            "HOM",
            "FUR",
            "SPR"
        ]
    },
    {
        "name": "Chris Berry",
        "region": "East",
        "total_sales": 12542.0,
        "monthly_breakdown": {
            "Jan": 1205.0,
            "Feb": 1976.0,
            "Mar": 655.0,
            "Apr": 722.0,
            "May": 797.0,
            "Jun": 563.0,
            "Jul": 982.0,
            "Aug": 585.0,
            "Sep": 1173.0,
            "Oct": 1503.0,
            "Nov": 1107.0,
            "Dec": 1274.0
        },
        "categories": [
            "TOY",
            "CLT",
            "SPR",
            "ELE",
            "BKS"
        ]
    },
    {
        "name": "Mr. Ricardo Villanueva",
        "region": "North",
        "total_sales": 14971.0,
        "monthly_breakdown": {
            "Jan": 897.0,
            "Feb": 1348.0,
            "Mar": 583.0,
            "Apr": 1019.0,
            "May": 1363.0,
            "Jun": 1810.0,
            "Jul": 1530.0,
            "Aug": 1131.0,
            "Sep": 1428.0,
            "Oct": 1680.0,
            "Nov": 1569.0,
            "Dec": 613.0
        },
        "categories": [
            "ELE",
            "BKS"
        ]
    },
    {
        "name": "Duane Shaw",
        "region": "Central",
        "total_sales": 15220.0,
        "monthly_breakdown": {
            "Jan": 1265.0,
            "Feb": 777.0,
            "Mar": 1212.0,
            "Apr": 1228.0,
            "May": 1999.0,
            "Jun": 1338.0,
            "Jul": 1375.0,
            "Aug": 1110.0,
            "Sep": 1576.0,
            "Oct": 860.0,
            "Nov": 1283.0,
            "Dec": 1197.0
        },
        "categories": [
            "FUR",
            "CLT"
        ]
    },
    {
        "name": "Katrina Bond",
        "region": "East",
        "total_sales": 13395.0,
        "monthly_breakdown": {
            "Jan": 903.0,
            "Feb": 1659.0,
            "Mar": 1681.0,
            "Apr": 875.0,
            "May": 1271.0,
            "Jun": 755.0,
            "Jul": 1485.0,
            "Aug": 696.0,
            "Sep": 696.0,
            "Oct": 1730.0,
            "Nov": 1008.0,
            "Dec": 636.0
        },
        "categories": [
            "HOM",
            "ELE",
            "CLT",
            "FUR"
        ]
    },
    {
        "name": "Glen Zimmerman",
        "region": "West",
        "total_sales": 17681.0,
        "monthly_breakdown": {
            "Jan": 1354.0,
            "Feb": 1295.0,
            "Mar": 1400.0,
            "Apr": 1282.0,
            "May": 1030.0,
            "Jun": 1929.0,
            "Jul": 1821.0,
            "Aug": 1806.0,
            "Sep": 1204.0,
            "Oct": 1946.0,
            "Nov": 1496.0,
            "Dec": 1118.0
        },
        "categories": [
            "FUR",
            "SPR"
        ]
    },
    {
        "name": "Nicholas Turner",
        "region": "North",
        "total_sales": 12287.0,
        "monthly_breakdown": {
            "Jan": 772.0,
            "Feb": 611.0,
            "Mar": 1151.0,
            "Apr": 690.0,
            "May": 1277.0,
            "Jun": 1425.0,
            "Jul": 1106.0,
            "Aug": 1065.0,
            "Sep": 1098.0,
            "Oct": 1130.0,
            "Nov": 1060.0,
            "Dec": 902.0
        },
        "categories": [
            "FUR"
        ]
    },
    {
        "name": "Danielle Mooney",
        "region": "West",
        "total_sales": 14857.0,
        "monthly_breakdown": {
            "Jan": 1306.0,
            "Feb": 1560.0,
            "Mar": 1095.0,
            "Apr": 571.0,
            "May": 813.0,
            "Jun": 1505.0,
            "Jul": 1842.0,
            "Aug": 1322.0,
            "Sep": 1513.0,
            "Oct": 977.0,
            "Nov": 1108.0,
            "Dec": 1245.0
        },
        "categories": [
            "ELE"
        ]
    },
    {
        "name": "Joshua Miles",
        "region": "West",
        "total_sales": 14997.0,
        "monthly_breakdown": {
            "Jan": 1702.0,
            "Feb": 686.0,
            "Mar": 1524.0,
            "Apr": 610.0,
            "May": 1153.0,
            "Jun": 1934.0,
            "Jul": 1906.0,
            "Aug": 760.0,
            "Sep": 1141.0,
            "Oct": 971.0,
            "Nov": 1181.0,
            "Dec": 1429.0
        },
        "categories": [
            "CLT",
            "HOM",
            "SPR"
        ]
    },
    {
        "name": "David Rodriguez",
        "region": "Central",
        "total_sales": 14819.0,
        "monthly_breakdown": {
            "Jan": 2000.0,
            "Feb": 600.0,
            "Mar": 522.0,
            "Apr": 586.0,
            "May": 1213.0,
            "Jun": 1420.0,
            "Jul": 1453.0,
            "Aug": 889.0,
            "Sep": 1962.0,
            "Oct": 1073.0,
            "Nov": 1605.0,
            "Dec": 1496.0
        },
        "categories": [
            "BKS",
            "HOM",
            "SPR",
            "ELE"
        ]
    },
    {
        "name": "Carlos Miller",
        "region": "East",
        "total_sales": 14126.0,
        "monthly_breakdown": {
            "Jan": 1637.0,
            "Feb": 1102.0,
            "Mar": 1214.0,
            "Apr": 1607.0,
            "May": 922.0,
            "Jun": 1000.0,
            "Jul": 1719.0,
            "Aug": 1045.0,
            "Sep": 1330.0,
            "Oct": 1315.0,
            "Nov": 584.0,
            "Dec": 651.0
        },
        "categories": [
            "TOY",
            "ELE",
            "HOM",
            "FUR",
            "BKS"
        ]
    },
    {
        "name": "Angela Wilcox",
        "region": "West",
        "total_sales": 17068.0,
        "monthly_breakdown": {
            "Jan": 1796.0,
            "Feb": 835.0,
            "Mar": 1479.0,
            "Apr": 1286.0,
            "May": 1534.0,
            "Jun": 1750.0,
            "Jul": 1719.0,
            "Aug": 1701.0,
            "Sep": 814.0,
            "Oct": 881.0,
            "Nov": 1396.0,
            "Dec": 1877.0
        },
        "categories": [
            "BKS"
        ]
    },
    {
        "name": "George Johnson",
        "region": "North",
        "total_sales": 16960.0,
        "monthly_breakdown": {
            "Jan": 790.0,
            "Feb": 572.0,
            "Mar": 1559.0,
            "Apr": 1879.0,
            "May": 1438.0,
            "Jun": 1083.0,
            "Jul": 1390.0,
            "Aug": 1952.0,
            "Sep": 1910.0,
            "Oct": 1296.0,
            "Nov": 1671.0,
            "Dec": 1420.0
        },
        "categories": [
            "FUR",
            "TOY",
            "BKS"
        ]
    },
    {
        "name": "Randy Stewart",
        "region": "Central",
        "total_sales": 12419.0,
        "monthly_breakdown": {
            "Jan": 1120.0,
            "Feb": 1056.0,
            "Mar": 842.0,
            "Apr": 1201.0,
            "May": 1267.0,
            "Jun": 1455.0,
            "Jul": 1622.0,
            "Aug": 741.0,
            "Sep": 1275.0,
            "Oct": 638.0,
            "Nov": 621.0,
            "Dec": 581.0
        },
        "categories": [
            "SPR",
            "HOM",
            "TOY",
            "FUR",
            "BKS"
        ]
    },
    {
        "name": "Jennifer Guerra",
        "region": "Central",
        "total_sales": 15213.0,
        "monthly_breakdown": {
            "Jan": 527.0,
            "Feb": 1235.0,
            "Mar": 1410.0,
            "Apr": 1972.0,
            "May": 1996.0,
            "Jun": 622.0,
            "Jul": 1913.0,
            "Aug": 729.0,
            "Sep": 598.0,
            "Oct": 1540.0,
            "Nov": 1350.0,
            "Dec": 1321.0
        },
        "categories": [
            "BKS",
            "SPR",
            "CLT",
            "AUT"
        ]
    },
    {
        "name": "Crystal Lewis",
        "region": "South",
        "total_sales": 11508.0,
        "monthly_breakdown": {
            "Jan": 744.0,
            "Feb": 849.0,
            "Mar": 1176.0,
            "Apr": 505.0,
            "May": 1326.0,
            "Jun": 1086.0,
            "Jul": 894.0,
            "Aug": 989.0,
            "Sep": 556.0,
            "Oct": 685.0,
            "Nov": 1411.0,
            "Dec": 1287.0
        },
        "categories": [
            "FUR",
            "ELE"
        ]
    },
    {
        "name": "James Braun",
        "region": "South",
        "total_sales": 13284.0,
        "monthly_breakdown": {
            "Jan": 1199.0,
            "Feb": 1607.0,
            "Mar": 1277.0,
            "Apr": 1189.0,
            "May": 1807.0,
            "Jun": 1087.0,
            "Jul": 738.0,
            "Aug": 556.0,
            "Sep": 1513.0,
            "Oct": 691.0,
            "Nov": 542.0,
            "Dec": 1078.0
        },
        "categories": [
            "HOM",
            "TOY",
            "SPR",
            "CLT"
        ]
    },
    {
        "name": "Erin Lee",
        "region": "South",
        "total_sales": 17581.0,
        "monthly_breakdown": {
            "Jan": 1895.0,
            "Feb": 1886.0,
            "Mar": 826.0,
            "Apr": 1170.0,
            "May": 1844.0,
            "Jun": 1482.0,
            "Jul": 1402.0,
            "Aug": 1725.0,
            "Sep": 1786.0,
            "Oct": 1447.0,
            "Nov": 600.0,
            "Dec": 1518.0
        },
        "categories": [
            "AUT",
            "ELE",
            "HOM",
            "CLT",
            "BKS"
        ]
    },
    {
        "name": "Crystal Rogers",
        "region": "Central",
        "total_sales": 16531.0,
        "monthly_breakdown": {
            "Jan": 1526.0,
            "Feb": 1878.0,
            "Mar": 1202.0,
            "Apr": 1779.0,
            "May": 838.0,
            "Jun": 928.0,
            "Jul": 792.0,
            "Aug": 1219.0,
            "Sep": 1425.0,
            "Oct": 1213.0,
            "Nov": 1860.0,
            "Dec": 1871.0
        },
        "categories": [
            "BKS",
            "FUR",
            "SPR"
        ]
    },
    {
        "name": "Joseph Garcia",
        "region": "East",
        "total_sales": 18433.0,
        "monthly_breakdown": {
            "Jan": 1566.0,
            "Feb": 1590.0,
            "Mar": 1236.0,
            "Apr": 1216.0,
            "May": 1896.0,
            "Jun": 1961.0,
            "Jul": 835.0,
            "Aug": 1795.0,
            "Sep": 1046.0,
            "Oct": 1822.0,
            "Nov": 1592.0,
            "Dec": 1878.0
        },
        "categories": [
            "HOM",
            "FUR",
            "SPR",
            "AUT",
            "TOY"
        ]
    },
    {
        "name": "Julie Henry",
        "region": "South",
        "total_sales": 15201.0,
        "monthly_breakdown": {
            "Jan": 1982.0,
            "Feb": 764.0,
            "Mar": 774.0,
            "Apr": 1092.0,
            "May": 1661.0,
            "Jun": 1641.0,
            "Jul": 1279.0,
            "Aug": 956.0,
            "Sep": 1475.0,
            "Oct": 604.0,
            "Nov": 1308.0,
            "Dec": 1665.0
        },
        "categories": [
            "AUT",
            "SPR",
            "HOM"
        ]
    },
    {
        "name": "Kyle Jordan",
        "region": "North",
        "total_sales": 14802.0,
        "monthly_breakdown": {
            "Jan": 1308.0,
            "Feb": 1691.0,
            "Mar": 1234.0,
            "Apr": 1102.0,
            "May": 1404.0,
            "Jun": 1427.0,
            "Jul": 795.0,
            "Aug": 627.0,
            "Sep": 1181.0,
            "Oct": 1166.0,
            "Nov": 1591.0,
            "Dec": 1276.0
        },
        "categories": [
            "CLT",
            "ELE",
            "TOY"
        ]
    },
    {
        "name": "Jason Booth",
        "region": "South",
        "total_sales": 16363.0,
        "monthly_breakdown": {
            "Jan": 1875.0,
            "Feb": 1318.0,
            "Mar": 1741.0,
            "Apr": 872.0,
            "May": 1841.0,
            "Jun": 1721.0,
            "Jul": 1582.0,
            "Aug": 1178.0,
            "Sep": 1188.0,
            "Oct": 1347.0,
            "Nov": 790.0,
            "Dec": 910.0
        },
        "categories": [
            "ELE",
            "HOM"
        ]
    },
    {
        "name": "Joseph Santana",
        "region": "North",
        "total_sales": 14030.0,
        "monthly_breakdown": {
            "Jan": 560.0,
            "Feb": 883.0,
            "Mar": 1848.0,
            "Apr": 1419.0,
            "May": 1302.0,
            "Jun": 1545.0,
            "Jul": 1163.0,
            "Aug": 640.0,
            "Sep": 833.0,
            "Oct": 716.0,
            "Nov": 1252.0,
            "Dec": 1869.0
        },
        "categories": [
            "AUT"
        ]
    },
    {
        "name": "Crystal Gomez",
        "region": "North",
        "total_sales": 12614.0,
        "monthly_breakdown": {
            "Jan": 723.0,
            "Feb": 1035.0,
            "Mar": 1575.0,
            "Apr": 581.0,
            "May": 1381.0,
            "Jun": 1635.0,
            "Jul": 814.0,
            "Aug": 1129.0,
            "Sep": 897.0,
            "Oct": 623.0,
            "Nov": 769.0,
            "Dec": 1452.0
        },
        "categories": [
            "ELE",
            "TOY",
            "FUR"
        ]
    },
    {
        "name": "Mindy Trujillo",
        "region": "Central",
        "total_sales": 13653.0,
        "monthly_breakdown": {
            "Jan": 542.0,
            "Feb": 1722.0,
            "Mar": 725.0,
            "Apr": 1153.0,
            "May": 1011.0,
            "Jun": 1262.0,
            "Jul": 1147.0,
            "Aug": 1667.0,
            "Sep": 1470.0,
            "Oct": 804.0,
            "Nov": 772.0,
            "Dec": 1378.0
        },
        "categories": [
            "TOY",
            "HOM"
        ]
    },
    {
        "name": "Sarah Taylor",
        "region": "West",
        "total_sales": 13527.0,
        "monthly_breakdown": {
            "Jan": 744.0,
            "Feb": 1457.0,
            "Mar": 691.0,
            "Apr": 630.0,
            "May": 1043.0,
            "Jun": 1826.0,
            "Jul": 714.0,
            "Aug": 689.0,
            "Sep": 1201.0,
            "Oct": 1515.0,
            "Nov": 1978.0,
            "Dec": 1039.0
        },
        "categories": [
            "BKS",
            "ELE"
        ]
    },
    {
        "name": "Daniel Clark",
        "region": "South",
        "total_sales": 15519.0,
        "monthly_breakdown": {
            "Jan": 1076.0,
            "Feb": 856.0,
            "Mar": 846.0,
            "Apr": 1962.0,
            "May": 1947.0,
            "Jun": 1028.0,
            "Jul": 1961.0,
            "Aug": 1013.0,
            "Sep": 1012.0,
            "Oct": 573.0,
            "Nov": 1989.0,
            "Dec": 1256.0
        },
        "categories": [
            "FUR"
        ]
    },
    {
        "name": "Daniel Kelley",
        "region": "Central",
        "total_sales": 16063.0,
        "monthly_breakdown": {
            "Jan": 1785.0,
            "Feb": 1537.0,
            "Mar": 963.0,
            "Apr": 1431.0,
            "May": 1691.0,
            "Jun": 727.0,
            "Jul": 1423.0,
            "Aug": 787.0,
            "Sep": 1642.0,
            "Oct": 944.0,
            "Nov": 1856.0,
            "Dec": 1277.0
        },
        "categories": [
            "AUT",
            "CLT",
            "FUR"
        ]
    },
    {
        "name": "Mark Larsen",
        "region": "Central",
        "total_sales": 13237.0,
        "monthly_breakdown": {
            "Jan": 1450.0,
            "Feb": 509.0,
            "Mar": 1588.0,
            "Apr": 579.0,
            "May": 1900.0,
            "Jun": 942.0,
            "Jul": 740.0,
            "Aug": 1179.0,
            "Sep": 858.0,
            "Oct": 1070.0,
            "Nov": 1433.0,
            "Dec": 989.0
        },
        "categories": [
            "CLT",
            "HOM",
            "FUR",
            "ELE"
        ]
    },
    {
        "name": "Kara Stevenson",
        "region": "West",
        "total_sales": 13802.0,
        "monthly_breakdown": {
            "Jan": 1099.0,
            "Feb": 1837.0,
            "Mar": 1675.0,
            "Apr": 564.0,
            "May": 554.0,
            "Jun": 1477.0,
            "Jul": 1356.0,
            "Aug": 1961.0,
            "Sep": 994.0,
            "Oct": 530.0,
            "Nov": 726.0,
            "Dec": 1029.0
        },
        "categories": [
            "CLT",
            "TOY",
            "SPR",
            "HOM",
            "BKS"
        ]
    },
    {
        "name": "Bobby Suarez",
        "region": "East",
        "total_sales": 16611.0,
        "monthly_breakdown": {
            "Jan": 1143.0,
            "Feb": 1675.0,
            "Mar": 1966.0,
            "Apr": 1992.0,
            "May": 1477.0,
            "Jun": 1822.0,
            "Jul": 1104.0,
            "Aug": 1570.0,
            "Sep": 871.0,
            "Oct": 900.0,
            "Nov": 1187.0,
            "Dec": 904.0
        },
        "categories": [
            "AUT",
            "SPR"
        ]
    },
    {
        "name": "Jacob Rogers",
        "region": "West",
        "total_sales": 13688.0,
        "monthly_breakdown": {
            "Jan": 679.0,
            "Feb": 1225.0,
            "Mar": 1575.0,
            "Apr": 1228.0,
            "May": 1333.0,
            "Jun": 734.0,
            "Jul": 1758.0,
            "Aug": 1382.0,
            "Sep": 955.0,
            "Oct": 787.0,
            "Nov": 980.0,
            "Dec": 1052.0
        },
        "categories": [
            "AUT"
        ]
    },
    {
        "name": "Brooke Ingram",
        "region": "East",
        "total_sales": 14444.0,
        "monthly_breakdown": {
            "Jan": 1152.0,
            "Feb": 1223.0,
            "Mar": 1563.0,
            "Apr": 1839.0,
            "May": 1841.0,
            "Jun": 576.0,
            "Jul": 1839.0,
            "Aug": 841.0,
            "Sep": 773.0,
            "Oct": 584.0,
            "Nov": 1530.0,
            "Dec": 683.0
        },
        "categories": [
            "ELE"
        ]
    },
    {
        "name": "Dillon Williams",
        "region": "Central",
        "total_sales": 14203.0,
        "monthly_breakdown": {
            "Jan": 1832.0,
            "Feb": 1776.0,
            "Mar": 1456.0,
            "Apr": 746.0,
            "May": 1563.0,
            "Jun": 1031.0,
            "Jul": 1800.0,
            "Aug": 646.0,
            "Sep": 758.0,
            "Oct": 759.0,
            "Nov": 537.0,
            "Dec": 1299.0
        },
        "categories": [
            "ELE",
            "FUR"
        ]
    },
    {
        "name": "Richard Zimmerman",
        "region": "Central",
        "total_sales": 17624.0,
        "monthly_breakdown": {
            "Jan": 1412.0,
            "Feb": 647.0,
            "Mar": 652.0,
            "Apr": 1515.0,
            "May": 1485.0,
            "Jun": 1654.0,
            "Jul": 1340.0,
            "Aug": 1962.0,
            "Sep": 1705.0,
            "Oct": 1991.0,
            "Nov": 1563.0,
            "Dec": 1698.0
        },
        "categories": [
            "ELE"
        ]
    },
    {
        "name": "Victoria Hernandez",
        "region": "South",
        "total_sales": 15634.0,
        "monthly_breakdown": {
            "Jan": 1681.0,
            "Feb": 1768.0,
            "Mar": 535.0,
            "Apr": 1708.0,
            "May": 1164.0,
            "Jun": 1765.0,
            "Jul": 1300.0,
            "Aug": 1715.0,
            "Sep": 1856.0,
            "Oct": 795.0,
            "Nov": 738.0,
            "Dec": 609.0
        },
        "categories": [
            "ELE"
        ]
    },
    {
        "name": "Erica Hodges",
        "region": "South",
        "total_sales": 15473.0,
        "monthly_breakdown": {
            "Jan": 714.0,
            "Feb": 1445.0,
            "Mar": 1372.0,
            "Apr": 898.0,
            "May": 1383.0,
            "Jun": 1898.0,
            "Jul": 992.0,
            "Aug": 934.0,
            "Sep": 993.0,
            "Oct": 1225.0,
            "Nov": 1855.0,
            "Dec": 1764.0
        },
        "categories": [
            "HOM",
            "BKS"
        ]
    },
    {
        "name": "Jason Harrell",
        "region": "South",
        "total_sales": 16352.0,
        "monthly_breakdown": {
            "Jan": 1968.0,
            "Feb": 642.0,
            "Mar": 1160.0,
            "Apr": 999.0,
            "May": 1786.0,
            "Jun": 1209.0,
            "Jul": 1205.0,
            "Aug": 1292.0,
            "Sep": 1786.0,
            "Oct": 1280.0,
            "Nov": 1538.0,
            "Dec": 1487.0
        },
        "categories": [
            "TOY"
        ]
    },
    {
        "name": "Justin Smith",
        "region": "East",
        "total_sales": 16820.0,
        "monthly_breakdown": {
            "Jan": 1557.0,
            "Feb": 1627.0,
            "Mar": 1247.0,
            "Apr": 1204.0,
            "May": 1943.0,
            "Jun": 564.0,
            "Jul": 924.0,
            "Aug": 1549.0,
            "Sep": 1639.0,
            "Oct": 1685.0,
            "Nov": 1211.0,
            "Dec": 1670.0
        },
        "categories": [
            "ELE",
            "BKS",
            "FUR",
            "SPR",
            "TOY"
        ]
    },
    {
        "name": "Bruce Long",
        "region": "Central",
        "total_sales": 14441.0,
        "monthly_breakdown": {
            "Jan": 660.0,
            "Feb": 1947.0,
            "Mar": 809.0,
            "Apr": 1232.0,
            "May": 764.0,
            "Jun": 946.0,
            "Jul": 1866.0,
            "Aug": 788.0,
            "Sep": 1624.0,
            "Oct": 722.0,
            "Nov": 1195.0,
            "Dec": 1888.0
        },
        "categories": [
            "BKS"
        ]
    },
    {
        "name": "Jamie Vargas",
        "region": "North",
        "total_sales": 15236.0,
        "monthly_breakdown": {
            "Jan": 928.0,
            "Feb": 1524.0,
            "Mar": 1775.0,
            "Apr": 1864.0,
            "May": 665.0,
            "Jun": 1850.0,
            "Jul": 774.0,
            "Aug": 1997.0,
            "Sep": 1270.0,
            "Oct": 972.0,
            "Nov": 567.0,
            "Dec": 1050.0
        },
        "categories": [
            "SPR",
            "ELE",
            "AUT",
            "FUR",
            "HOM"
        ]
    },
    {
        "name": "Michael Stone",
        "region": "South",
        "total_sales": 12474.0,
        "monthly_breakdown": {
            "Jan": 957.0,
            "Feb": 1783.0,
            "Mar": 1149.0,
            "Apr": 647.0,
            "May": 1001.0,
            "Jun": 1463.0,
            "Jul": 566.0,
            "Aug": 1144.0,
            "Sep": 615.0,
            "Oct": 1299.0,
            "Nov": 1093.0,
            "Dec": 757.0
        },
        "categories": [
            "BKS",
            "SPR",
            "TOY",
            "HOM",
            "AUT"
        ]
    },
    {
        "name": "Sara Collins",
        "region": "Central",
        "total_sales": 13710.0,
        "monthly_breakdown": {
            "Jan": 923.0,
            "Feb": 1853.0,
            "Mar": 848.0,
            "Apr": 510.0,
            "May": 1662.0,
            "Jun": 941.0,
            "Jul": 527.0,
            "Aug": 882.0,
            "Sep": 1791.0,
            "Oct": 613.0,
            "Nov": 1685.0,
            "Dec": 1475.0
        },
        "categories": [
            "TOY"
        ]
    },
    {
        "name": "Phillip Petersen",
        "region": "Central",
        "total_sales": 14553.0,
        "monthly_breakdown": {
            "Jan": 1557.0,
            "Feb": 1787.0,
            "Mar": 589.0,
            "Apr": 1353.0,
            "May": 993.0,
            "Jun": 881.0,
            "Jul": 1879.0,
            "Aug": 1168.0,
            "Sep": 1804.0,
            "Oct": 565.0,
            "Nov": 1079.0,
            "Dec": 898.0
        },
        "categories": [
            "BKS",
            "SPR"
        ]
    },
    {
        "name": "Donna Poole",
        "region": "South",
        "total_sales": 14346.0,
        "monthly_breakdown": {
            "Jan": 1089.0,
            "Feb": 806.0,
            "Mar": 900.0,
            "Apr": 1605.0,
            "May": 1909.0,
            "Jun": 1308.0,
            "Jul": 1699.0,
            "Aug": 575.0,
            "Sep": 1513.0,
            "Oct": 673.0,
            "Nov": 689.0,
            "Dec": 1580.0
        },
        "categories": [
            "BKS"
        ]
    },
    {
        "name": "Timothy Lopez",
        "region": "South",
        "total_sales": 14090.0,
        "monthly_breakdown": {
            "Jan": 1036.0,
            "Feb": 1345.0,
            "Mar": 741.0,
            "Apr": 1793.0,
            "May": 1784.0,
            "Jun": 606.0,
            "Jul": 1070.0,
            "Aug": 1014.0,
            "Sep": 1098.0,
            "Oct": 1800.0,
            "Nov": 1146.0,
            "Dec": 657.0
        },
        "categories": [
            "SPR",
            "CLT",
            "AUT",
            "ELE",
            "BKS"
        ]
    },
    {
        "name": "Daniel Garcia",
        "region": "North",
        "total_sales": 14512.0,
        "monthly_breakdown": {
            "Jan": 782.0,
            "Feb": 1699.0,
            "Mar": 714.0,
            "Apr": 1641.0,
            "May": 755.0,
            "Jun": 1397.0,
            "Jul": 921.0,
            "Aug": 1594.0,
            "Sep": 601.0,
            "Oct": 892.0,
            "Nov": 1553.0,
            "Dec": 1963.0
        },
        "categories": [
            "AUT"
        ]
    },
    {
        "name": "John Kirby",
        "region": "East",
        "total_sales": 15837.0,
        "monthly_breakdown": {
            "Jan": 1807.0,
            "Feb": 673.0,
            "Mar": 1139.0,
            "Apr": 576.0,
            "May": 1253.0,
            "Jun": 1148.0,
            "Jul": 1817.0,
            "Aug": 1282.0,
            "Sep": 1409.0,
            "Oct": 1575.0,
            "Nov": 1751.0,
            "Dec": 1407.0
        },
        "categories": [
            "SPR"
        ]
    },
    {
        "name": "Danielle Hughes",
        "region": "Central",
        "total_sales": 13930.0,
        "monthly_breakdown": {
            "Jan": 991.0,
            "Feb": 1203.0,
            "Mar": 822.0,
            "Apr": 679.0,
            "May": 1479.0,
            "Jun": 854.0,
            "Jul": 1023.0,
            "Aug": 741.0,
            "Sep": 1077.0,
            "Oct": 1551.0,
            "Nov": 1978.0,
            "Dec": 1532.0
        },
        "categories": [
            "HOM",
            "ELE",
            "SPR",
            "FUR",
            "TOY"
        ]
    },
    {
        "name": "Austin Dickerson",
        "region": "South",
        "total_sales": 16083.0,
        "monthly_breakdown": {
            "Jan": 1110.0,
            "Feb": 1341.0,
            "Mar": 960.0,
            "Apr": 1980.0,
            "May": 1156.0,
            "Jun": 1665.0,
            "Jul": 1479.0,
            "Aug": 996.0,
            "Sep": 1831.0,
            "Oct": 754.0,
            "Nov": 1355.0,
            "Dec": 1456.0
        },
        "categories": [
            "ELE",
            "BKS",
            "HOM",
            "AUT"
        ]
    },
    {
        "name": "Emily Patterson",
        "region": "West",
        "total_sales": 14209.0,
        "monthly_breakdown": {
            "Jan": 845.0,
            "Feb": 1458.0,
            "Mar": 993.0,
            "Apr": 1143.0,
            "May": 517.0,
            "Jun": 1030.0,
            "Jul": 1644.0,
            "Aug": 1018.0,
            "Sep": 1052.0,
            "Oct": 894.0,
            "Nov": 1662.0,
            "Dec": 1953.0
        },
        "categories": [
            "HOM",
            "SPR",
            "AUT"
        ]
    },
    {
        "name": "Steven Hall",
        "region": "South",
        "total_sales": 13404.0,
        "monthly_breakdown": {
            "Jan": 797.0,
            "Feb": 1771.0,
            "Mar": 1546.0,
            "Apr": 1267.0,
            "May": 769.0,
            "Jun": 751.0,
            "Jul": 1827.0,
            "Aug": 1482.0,
            "Sep": 684.0,
            "Oct": 1371.0,
            "Nov": 606.0,
            "Dec": 533.0
        },
        "categories": [
            "AUT"
        ]
    },
    {
        "name": "Dr. Christopher Coleman",
        "region": "West",
        "total_sales": 13160.0,
        "monthly_breakdown": {
            "Jan": 1093.0,
            "Feb": 912.0,
            "Mar": 695.0,
            "Apr": 1194.0,
            "May": 1130.0,
            "Jun": 1223.0,
            "Jul": 1881.0,
            "Aug": 538.0,
            "Sep": 1235.0,
            "Oct": 1462.0,
            "Nov": 1204.0,
            "Dec": 593.0
        },
        "categories": [
            "HOM"
        ]
    },
    {
        "name": "Julia Hernandez",
        "region": "West",
        "total_sales": 16213.0,
        "monthly_breakdown": {
            "Jan": 731.0,
            "Feb": 1316.0,
            "Mar": 1552.0,
            "Apr": 591.0,
            "May": 928.0,
            "Jun": 1983.0,
            "Jul": 1620.0,
            "Aug": 969.0,
            "Sep": 1817.0,
            "Oct": 1878.0,
            "Nov": 883.0,
            "Dec": 1945.0
        },
        "categories": [
            "ELE"
        ]
    },
    {
        "name": "Timothy Gomez",
        "region": "East",
        "total_sales": 16390.0,
        "monthly_breakdown": {
            "Jan": 1443.0,
            "Feb": 1889.0,
            "Mar": 580.0,
            "Apr": 1327.0,
            "May": 1516.0,
            "Jun": 1981.0,
            "Jul": 1670.0,
            "Aug": 1419.0,
            "Sep": 557.0,
            "Oct": 1024.0,
            "Nov": 1107.0,
            "Dec": 1877.0
        },
        "categories": [
            "BKS",
            "AUT",
            "TOY",
            "ELE"
        ]
    },
    {
        "name": "Brittany Castaneda",
        "region": "Central",
        "total_sales": 15408.0,
        "monthly_breakdown": {
            "Jan": 1909.0,
            "Feb": 1135.0,
            "Mar": 940.0,
            "Apr": 1455.0,
            "May": 911.0,
            "Jun": 1583.0,
            "Jul": 1246.0,
            "Aug": 742.0,
            "Sep": 527.0,
            "Oct": 1815.0,
            "Nov": 1772.0,
            "Dec": 1373.0
        },
        "categories": [
            "FUR",
            "CLT",
            "TOY",
            "ELE",
            "SPR"
        ]
    },
    {
        "name": "Zachary Zamora",
        "region": "East",
        "total_sales": 18056.0,
        "monthly_breakdown": {
            "Jan": 792.0,
            "Feb": 1787.0,
            "Mar": 1037.0,
            "Apr": 1881.0,
            "May": 1472.0,
            "Jun": 639.0,
            "Jul": 1633.0,
            "Aug": 1894.0,
            "Sep": 1826.0,
            "Oct": 1929.0,
            "Nov": 1717.0,
            "Dec": 1449.0
        },
        "categories": [
            "BKS"
        ]
    },
    {
        "name": "Walter Jones",
        "region": "Central",
        "total_sales": 14061.0,
        "monthly_breakdown": {
            "Jan": 598.0,
            "Feb": 1794.0,
            "Mar": 1392.0,
            "Apr": 1408.0,
            "May": 530.0,
            "Jun": 759.0,
            "Jul": 1175.0,
            "Aug": 1897.0,
            "Sep": 1419.0,
            "Oct": 1735.0,
            "Nov": 618.0,
            "Dec": 736.0
        },
        "categories": [
            "TOY",
            "BKS",
            "HOM"
        ]
    },
    {
        "name": "Ryan Boyle",
        "region": "East",
        "total_sales": 14765.0,
        "monthly_breakdown": {
            "Jan": 1364.0,
            "Feb": 784.0,
            "Mar": 1728.0,
            "Apr": 871.0,
            "May": 1323.0,
            "Jun": 687.0,
            "Jul": 553.0,
            "Aug": 1875.0,
            "Sep": 976.0,
            "Oct": 1282.0,
            "Nov": 1815.0,
            "Dec": 1507.0
        },
        "categories": [
            "AUT",
            "ELE",
            "BKS",
            "FUR"
        ]
    },
    {
        "name": "Nathan Tapia",
        "region": "North",
        "total_sales": 15127.0,
        "monthly_breakdown": {
            "Jan": 500.0,
            "Feb": 1590.0,
            "Mar": 601.0,
            "Apr": 1128.0,
            "May": 1639.0,
            "Jun": 588.0,
            "Jul": 1947.0,
            "Aug": 1405.0,
            "Sep": 1779.0,
            "Oct": 1120.0,
            "Nov": 1625.0,
            "Dec": 1205.0
        },
        "categories": [
            "HOM",
            "FUR"
        ]
    },
    {
        "name": "Kathryn Pittman",
        "region": "Central",
        "total_sales": 16683.0,
        "monthly_breakdown": {
            "Jan": 1070.0,
            "Feb": 934.0,
            "Mar": 931.0,
            "Apr": 1882.0,
            "May": 1918.0,
            "Jun": 860.0,
            "Jul": 1694.0,
            "Aug": 1796.0,
            "Sep": 1759.0,
            "Oct": 864.0,
            "Nov": 1447.0,
            "Dec": 1528.0
        },
        "categories": [
            "TOY",
            "ELE",
            "CLT"
        ]
    },
    {
        "name": "Joe Murray",
        "region": "Central",
        "total_sales": 14430.0,
        "monthly_breakdown": {
            "Jan": 842.0,
            "Feb": 1343.0,
            "Mar": 1684.0,
            "Apr": 1756.0,
            "May": 1334.0,
            "Jun": 915.0,
            "Jul": 505.0,
            "Aug": 1898.0,
            "Sep": 1577.0,
            "Oct": 617.0,
            "Nov": 920.0,
            "Dec": 1039.0
        },
        "categories": [
            "TOY",
            "AUT",
            "SPR",
            "HOM",
            "FUR"
        ]
    },
    {
        "name": "Lauren Lynch",
        "region": "South",
        "total_sales": 13626.0,
        "monthly_breakdown": {
            "Jan": 1816.0,
            "Feb": 1182.0,
            "Mar": 510.0,
            "Apr": 767.0,
            "May": 1596.0,
            "Jun": 1848.0,
            "Jul": 531.0,
            "Aug": 516.0,
            "Sep": 1315.0,
            "Oct": 1948.0,
            "Nov": 908.0,
            "Dec": 689.0
        },
        "categories": [
            "AUT",
            "ELE",
            "HOM",
            "SPR",
            "TOY"
        ]
    },
    {
        "name": "Diane Stone DDS",
        "region": "North",
        "total_sales": 15091.0,
        "monthly_breakdown": {
            "Jan": 951.0,
            "Feb": 776.0,
            "Mar": 689.0,
            "Apr": 1712.0,
            "May": 1337.0,
            "Jun": 1667.0,
            "Jul": 1508.0,
            "Aug": 1642.0,
            "Sep": 853.0,
            "Oct": 1663.0,
            "Nov": 1589.0,
            "Dec": 704.0
        },
        "categories": [
            "TOY"
        ]
    },
    {
        "name": "Julie Kennedy",
        "region": "Central",
        "total_sales": 12909.0,
        "monthly_breakdown": {
            "Jan": 1348.0,
            "Feb": 770.0,
            "Mar": 1301.0,
            "Apr": 960.0,
            "May": 915.0,
            "Jun": 1156.0,
            "Jul": 871.0,
            "Aug": 1472.0,
            "Sep": 706.0,
            "Oct": 1030.0,
            "Nov": 644.0,
            "Dec": 1736.0
        },
        "categories": [
            "SPR",
            "BKS",
            "FUR",
            "TOY",
            "HOM"
        ]
    },
    {
        "name": "Peter Zhang",
        "region": "East",
        "total_sales": 13378.0,
        "monthly_breakdown": {
            "Jan": 1942.0,
            "Feb": 1684.0,
            "Mar": 1389.0,
            "Apr": 1074.0,
            "May": 799.0,
            "Jun": 505.0,
            "Jul": 1359.0,
            "Aug": 1500.0,
            "Sep": 504.0,
            "Oct": 895.0,
            "Nov": 599.0,
            "Dec": 1128.0
        },
        "categories": [
            "AUT",
            "FUR",
            "HOM"
        ]
    },
    {
        "name": "Gary Weaver",
        "region": "South",
        "total_sales": 14395.0,
        "monthly_breakdown": {
            "Jan": 574.0,
            "Feb": 1392.0,
            "Mar": 833.0,
            "Apr": 1032.0,
            "May": 1718.0,
            "Jun": 1182.0,
            "Jul": 1445.0,
            "Aug": 1828.0,
            "Sep": 801.0,
            "Oct": 760.0,
            "Nov": 1093.0,
            "Dec": 1737.0
        },
        "categories": [
            "ELE",
            "CLT",
            "BKS"
        ]
    },
    {
        "name": "Adam Watson",
        "region": "North",
        "total_sales": 14194.0,
        "monthly_breakdown": {
            "Jan": 1789.0,
            "Feb": 554.0,
            "Mar": 1717.0,
            "Apr": 600.0,
            "May": 1476.0,
            "Jun": 588.0,
            "Jul": 1081.0,
            "Aug": 1018.0,
            "Sep": 992.0,
            "Oct": 1157.0,
            "Nov": 1403.0,
            "Dec": 1819.0
        },
        "categories": [
            "TOY",
            "FUR",
            "CLT"
        ]
    },
    {
        "name": "Ryan Mitchell",
        "region": "Central",
        "total_sales": 16617.0,
        "monthly_breakdown": {
            "Jan": 1247.0,
            "Feb": 1271.0,
            "Mar": 1327.0,
            "Apr": 1999.0,
            "May": 1546.0,
            "Jun": 1359.0,
            "Jul": 717.0,
            "Aug": 1934.0,
            "Sep": 870.0,
            "Oct": 1599.0,
            "Nov": 1096.0,
            "Dec": 1652.0
        },
        "categories": [
            "HOM",
            "FUR"
        ]
    },
    {
        "name": "Kenneth Mccormick",
        "region": "East",
        "total_sales": 15159.0,
        "monthly_breakdown": {
            "Jan": 1164.0,
            "Feb": 1894.0,
            "Mar": 668.0,
            "Apr": 1549.0,
            "May": 1715.0,
            "Jun": 880.0,
            "Jul": 1971.0,
            "Aug": 1129.0,
            "Sep": 1672.0,
            "Oct": 936.0,
            "Nov": 935.0,
            "Dec": 646.0
        },
        "categories": [
            "FUR"
        ]
    },
    {
        "name": "Joseph White",
        "region": "Central",
        "total_sales": 13664.0,
        "monthly_breakdown": {
            "Jan": 1166.0,
            "Feb": 801.0,
            "Mar": 811.0,
            "Apr": 1957.0,
            "May": 1667.0,
            "Jun": 665.0,
            "Jul": 960.0,
            "Aug": 1250.0,
            "Sep": 895.0,
            "Oct": 959.0,
            "Nov": 905.0,
            "Dec": 1628.0
        },
        "categories": [
            "TOY",
            "AUT",
            "BKS",
            "ELE"
        ]
    },
    {
        "name": "Christopher Rodriguez",
        "region": "North",
        "total_sales": 13467.0,
        "monthly_breakdown": {
            "Jan": 1355.0,
            "Feb": 1303.0,
            "Mar": 961.0,
            "Apr": 1874.0,
            "May": 503.0,
            "Jun": 784.0,
            "Jul": 1719.0,
            "Aug": 776.0,
            "Sep": 598.0,
            "Oct": 720.0,
            "Nov": 1527.0,
            "Dec": 1347.0
        },
        "categories": [
            "TOY",
            "FUR",
            "ELE",
            "SPR",
            "HOM"
        ]
    },
    {
        "name": "Danielle Murphy",
        "region": "West",
        "total_sales": 12056.0,
        "monthly_breakdown": {
            "Jan": 1356.0,
            "Feb": 846.0,
            "Mar": 1298.0,
            "Apr": 700.0,
            "May": 556.0,
            "Jun": 551.0,
            "Jul": 559.0,
            "Aug": 1348.0,
            "Sep": 1328.0,
            "Oct": 845.0,
            "Nov": 1892.0,
            "Dec": 777.0
        },
        "categories": [
            "TOY",
            "SPR",
            "FUR",
            "BKS"
        ]
    },
    {
        "name": "Angela Shah",
        "region": "South",
        "total_sales": 18134.0,
        "monthly_breakdown": {
            "Jan": 1177.0,
            "Feb": 1383.0,
            "Mar": 1514.0,
            "Apr": 1666.0,
            "May": 1416.0,
            "Jun": 1586.0,
            "Jul": 1796.0,
            "Aug": 1982.0,
            "Sep": 1051.0,
            "Oct": 1293.0,
            "Nov": 1931.0,
            "Dec": 1339.0
        },
        "categories": [
            "ELE",
            "HOM",
            "TOY",
            "BKS",
            "FUR"
        ]
    },
    {
        "name": "Jeffery Patton",
        "region": "Central",
        "total_sales": 14243.0,
        "monthly_breakdown": {
            "Jan": 817.0,
            "Feb": 1656.0,
            "Mar": 743.0,
            "Apr": 1452.0,
            "May": 1248.0,
            "Jun": 1545.0,
            "Jul": 660.0,
            "Aug": 518.0,
            "Sep": 1471.0,
            "Oct": 1999.0,
            "Nov": 1558.0,
            "Dec": 576.0
        },
        "categories": [
            "CLT"
        ]
    },
    {
        "name": "John Montgomery",
        "region": "West",
        "total_sales": 15058.0,
        "monthly_breakdown": {
            "Jan": 1645.0,
            "Feb": 638.0,
            "Mar": 1567.0,
            "Apr": 879.0,
            "May": 1713.0,
            "Jun": 947.0,
            "Jul": 1240.0,
            "Aug": 1982.0,
            "Sep": 517.0,
            "Oct": 1020.0,
            "Nov": 1843.0,
            "Dec": 1067.0
        },
        "categories": [
            "ELE",
            "FUR",
            "TOY"
        ]
    },
    {
        "name": "Kelly Glover",
        "region": "South",
        "total_sales": 14485.0,
        "monthly_breakdown": {
            "Jan": 1213.0,
            "Feb": 1229.0,
            "Mar": 1516.0,
            "Apr": 1403.0,
            "May": 1910.0,
            "Jun": 870.0,
            "Jul": 1682.0,
            "Aug": 1050.0,
            "Sep": 898.0,
            "Oct": 1215.0,
            "Nov": 832.0,
            "Dec": 667.0
        },
        "categories": [
            "TOY",
            "ELE",
            "FUR",
            "SPR",
            "AUT"
        ]
    },
    {
        "name": "Lawrence Armstrong",
        "region": "West",
        "total_sales": 14489.0,
        "monthly_breakdown": {
            "Jan": 1128.0,
            "Feb": 1301.0,
            "Mar": 876.0,
            "Apr": 904.0,
            "May": 1474.0,
            "Jun": 1068.0,
            "Jul": 1546.0,
            "Aug": 1610.0,
            "Sep": 1187.0,
            "Oct": 1757.0,
            "Nov": 1112.0,
            "Dec": 526.0
        },
        "categories": [
            "TOY",
            "FUR",
            "HOM",
            "ELE",
            "BKS"
        ]
    },
    {
        "name": "Susan Montoya",
        "region": "North",
        "total_sales": 13085.0,
        "monthly_breakdown": {
            "Jan": 1335.0,
            "Feb": 602.0,
            "Mar": 1247.0,
            "Apr": 1554.0,
            "May": 758.0,
            "Jun": 1438.0,
            "Jul": 1921.0,
            "Aug": 506.0,
            "Sep": 644.0,
            "Oct": 1038.0,
            "Nov": 1357.0,
            "Dec": 685.0
        },
        "categories": [
            "TOY"
        ]
    },
    {
        "name": "Jason Underwood",
        "region": "East",
        "total_sales": 13987.0,
        "monthly_breakdown": {
            "Jan": 1537.0,
            "Feb": 1066.0,
            "Mar": 1310.0,
            "Apr": 1210.0,
            "May": 684.0,
            "Jun": 1294.0,
            "Jul": 1737.0,
            "Aug": 1221.0,
            "Sep": 632.0,
            "Oct": 986.0,
            "Nov": 1388.0,
            "Dec": 922.0
        },
        "categories": [
            "TOY",
            "CLT"
        ]
    },
    {
        "name": "Amy West",
        "region": "East",
        "total_sales": 15862.0,
        "monthly_breakdown": {
            "Jan": 1503.0,
            "Feb": 698.0,
            "Mar": 996.0,
            "Apr": 1070.0,
            "May": 1599.0,
            "Jun": 1308.0,
            "Jul": 1899.0,
            "Aug": 1817.0,
            "Sep": 1828.0,
            "Oct": 816.0,
            "Nov": 1393.0,
            "Dec": 935.0
        },
        "categories": [
            "AUT",
            "HOM",
            "FUR",
            "ELE",
            "SPR"
        ]
    },
    {
        "name": "Melinda Mitchell",
        "region": "North",
        "total_sales": 15391.0,
        "monthly_breakdown": {
            "Jan": 1834.0,
            "Feb": 1640.0,
            "Mar": 1815.0,
            "Apr": 1162.0,
            "May": 1282.0,
            "Jun": 1706.0,
            "Jul": 1252.0,
            "Aug": 817.0,
            "Sep": 1381.0,
            "Oct": 679.0,
            "Nov": 1000.0,
            "Dec": 823.0
        },
        "categories": [
            "HOM",
            "BKS",
            "TOY",
            "ELE"
        ]
    },
    {
        "name": "Andrea Wilson",
        "region": "South",
        "total_sales": 13691.0,
        "monthly_breakdown": {
            "Jan": 1664.0,
            "Feb": 1430.0,
            "Mar": 1143.0,
            "Apr": 588.0,
            "May": 1355.0,
            "Jun": 825.0,
            "Jul": 1066.0,
            "Aug": 849.0,
            "Sep": 989.0,
            "Oct": 1290.0,
            "Nov": 1653.0,
            "Dec": 839.0
        },
        "categories": [
            "HOM"
        ]
    },
    {
        "name": "Matthew Grimes",
        "region": "Central",
        "total_sales": 14699.0,
        "monthly_breakdown": {
            "Jan": 588.0,
            "Feb": 1946.0,
            "Mar": 771.0,
            "Apr": 1892.0,
            "May": 1400.0,
            "Jun": 654.0,
            "Jul": 930.0,
            "Aug": 1696.0,
            "Sep": 666.0,
            "Oct": 1312.0,
            "Nov": 1866.0,
            "Dec": 978.0
        },
        "categories": [
            "SPR",
            "TOY",
            "AUT",
            "ELE"
        ]
    },
    {
        "name": "Joseph Chase",
        "region": "West",
        "total_sales": 16291.0,
        "monthly_breakdown": {
            "Jan": 807.0,
            "Feb": 518.0,
            "Mar": 1327.0,
            "Apr": 1975.0,
            "May": 900.0,
            "Jun": 661.0,
            "Jul": 1965.0,
            "Aug": 1877.0,
            "Sep": 1928.0,
            "Oct": 1928.0,
            "Nov": 1189.0,
            "Dec": 1216.0
        },
        "categories": [
            "FUR",
            "TOY",
            "CLT",
            "ELE",
            "AUT"
        ]
    },
    {
        "name": "Whitney Hernandez",
        "region": "Central",
        "total_sales": 15051.0,
        "monthly_breakdown": {
            "Jan": 1379.0,
            "Feb": 1815.0,
            "Mar": 1784.0,
            "Apr": 1786.0,
            "May": 862.0,
            "Jun": 1197.0,
            "Jul": 1134.0,
            "Aug": 670.0,
            "Sep": 1077.0,
            "Oct": 1462.0,
            "Nov": 1218.0,
            "Dec": 667.0
        },
        "categories": [
            "FUR",
            "SPR"
        ]
    },
    {
        "name": "Dylan Becker",
        "region": "Central",
        "total_sales": 17612.0,
        "monthly_breakdown": {
            "Jan": 749.0,
            "Feb": 1071.0,
            "Mar": 1300.0,
            "Apr": 1699.0,
            "May": 1470.0,
            "Jun": 1850.0,
            "Jul": 1645.0,
            "Aug": 1778.0,
            "Sep": 1834.0,
            "Oct": 1623.0,
            "Nov": 1924.0,
            "Dec": 669.0
        },
        "categories": [
            "AUT",
            "SPR",
            "CLT",
            "FUR"
        ]
    },
    {
        "name": "Christopher Hernandez",
        "region": "Central",
        "total_sales": 16223.0,
        "monthly_breakdown": {
            "Jan": 1414.0,
            "Feb": 863.0,
            "Mar": 1739.0,
            "Apr": 1225.0,
            "May": 969.0,
            "Jun": 1678.0,
            "Jul": 989.0,
            "Aug": 1468.0,
            "Sep": 1393.0,
            "Oct": 1983.0,
            "Nov": 1480.0,
            "Dec": 1022.0
        },
        "categories": [
            "FUR",
            "ELE",
            "CLT"
        ]
    },
    {
        "name": "Bill Spencer",
        "region": "North",
        "total_sales": 15062.0,
        "monthly_breakdown": {
            "Jan": 688.0,
            "Feb": 1451.0,
            "Mar": 805.0,
            "Apr": 813.0,
            "May": 957.0,
            "Jun": 1161.0,
            "Jul": 1359.0,
            "Aug": 1868.0,
            "Sep": 785.0,
            "Oct": 1658.0,
            "Nov": 1799.0,
            "Dec": 1718.0
        },
        "categories": [
            "TOY",
            "SPR"
        ]
    },
    {
        "name": "Maria Silva",
        "region": "South",
        "total_sales": 16529.0,
        "monthly_breakdown": {
            "Jan": 1600.0,
            "Feb": 580.0,
            "Mar": 1614.0,
            "Apr": 1754.0,
            "May": 1807.0,
            "Jun": 631.0,
            "Jul": 1688.0,
            "Aug": 1997.0,
            "Sep": 818.0,
            "Oct": 728.0,
            "Nov": 1377.0,
            "Dec": 1935.0
        },
        "categories": [
            "HOM",
            "ELE",
            "SPR",
            "CLT"
        ]
    },
    {
        "name": "Catherine Sawyer",
        "region": "South",
        "total_sales": 16619.0,
        "monthly_breakdown": {
            "Jan": 933.0,
            "Feb": 1658.0,
            "Mar": 1607.0,
            "Apr": 1627.0,
            "May": 1999.0,
            "Jun": 833.0,
            "Jul": 1726.0,
            "Aug": 1908.0,
            "Sep": 783.0,
            "Oct": 1559.0,
            "Nov": 898.0,
            "Dec": 1088.0
        },
        "categories": [
            "SPR",
            "TOY",
            "FUR"
        ]
    },
    {
        "name": "Bruce House",
        "region": "East",
        "total_sales": 17539.0,
        "monthly_breakdown": {
            "Jan": 629.0,
            "Feb": 1510.0,
            "Mar": 1957.0,
            "Apr": 1340.0,
            "May": 1262.0,
            "Jun": 1731.0,
            "Jul": 1747.0,
            "Aug": 980.0,
            "Sep": 960.0,
            "Oct": 1978.0,
            "Nov": 1954.0,
            "Dec": 1491.0
        },
        "categories": [
            "CLT",
            "BKS",
            "TOY"
        ]
    },
    {
        "name": "Cassie Guerrero",
        "region": "Central",
        "total_sales": 14150.0,
        "monthly_breakdown": {
            "Jan": 528.0,
            "Feb": 915.0,
            "Mar": 1237.0,
            "Apr": 1918.0,
            "May": 1348.0,
            "Jun": 1390.0,
            "Jul": 1388.0,
            "Aug": 505.0,
            "Sep": 1570.0,
            "Oct": 1813.0,
            "Nov": 694.0,
            "Dec": 844.0
        },
        "categories": [
            "SPR"
        ]
    },
    {
        "name": "Lynn Rodriguez",
        "region": "Central",
        "total_sales": 16241.0,
        "monthly_breakdown": {
            "Jan": 1297.0,
            "Feb": 1535.0,
            "Mar": 849.0,
            "Apr": 1875.0,
            "May": 1231.0,
            "Jun": 1046.0,
            "Jul": 1611.0,
            "Aug": 1542.0,
            "Sep": 1437.0,
            "Oct": 1492.0,
            "Nov": 833.0,
            "Dec": 1493.0
        },
        "categories": [
            "CLT",
            "FUR"
        ]
    },
    {
        "name": "Amy Ryan",
        "region": "South",
        "total_sales": 14681.0,
        "monthly_breakdown": {
            "Jan": 1447.0,
            "Feb": 629.0,
            "Mar": 1434.0,
            "Apr": 1518.0,
            "May": 1459.0,
            "Jun": 1758.0,
            "Jul": 570.0,
            "Aug": 658.0,
            "Sep": 776.0,
            "Oct": 1838.0,
            "Nov": 888.0,
            "Dec": 1706.0
        },
        "categories": [
            "FUR"
        ]
    },
    {
        "name": "Edgar Garcia",
        "region": "South",
        "total_sales": 18072.0,
        "monthly_breakdown": {
            "Jan": 1969.0,
            "Feb": 1271.0,
            "Mar": 1847.0,
            "Apr": 500.0,
            "May": 1723.0,
            "Jun": 1996.0,
            "Jul": 1507.0,
            "Aug": 1368.0,
            "Sep": 1044.0,
            "Oct": 1863.0,
            "Nov": 1400.0,
            "Dec": 1584.0
        },
        "categories": [
            "CLT",
            "ELE",
            "HOM"
        ]
    },
    {
        "name": "Christopher Medina",
        "region": "North",
        "total_sales": 15506.0,
        "monthly_breakdown": {
            "Jan": 1461.0,
            "Feb": 1595.0,
            "Mar": 579.0,
            "Apr": 1878.0,
            "May": 1443.0,
            "Jun": 1610.0,
            "Jul": 1030.0,
            "Aug": 1571.0,
            "Sep": 1151.0,
            "Oct": 888.0,
            "Nov": 871.0,
            "Dec": 1429.0
        },
        "categories": [
            "FUR",
            "HOM",
            "BKS",
            "ELE",
            "SPR"
        ]
    },
    {
        "name": "Desiree Johnson",
        "region": "South",
        "total_sales": 15832.0,
        "monthly_breakdown": {
            "Jan": 1304.0,
            "Feb": 754.0,
            "Mar": 1067.0,
            "Apr": 1492.0,
            "May": 1491.0,
            "Jun": 1048.0,
            "Jul": 1631.0,
            "Aug": 756.0,
            "Sep": 1121.0,
            "Oct": 1924.0,
            "Nov": 1291.0,
            "Dec": 1953.0
        },
        "categories": [
            "AUT",
            "TOY",
            "HOM",
            "BKS"
        ]
    },
    {
        "name": "Kimberly Jennings",
        "region": "Central",
        "total_sales": 15408.0,
        "monthly_breakdown": {
            "Jan": 574.0,
            "Feb": 1404.0,
            "Mar": 678.0,
            "Apr": 1937.0,
            "May": 1146.0,
            "Jun": 931.0,
            "Jul": 1497.0,
            "Aug": 1923.0,
            "Sep": 502.0,
            "Oct": 1398.0,
            "Nov": 1632.0,
            "Dec": 1786.0
        },
        "categories": [
            "HOM",
            "SPR",
            "TOY"
        ]
    },
    {
        "name": "Christopher Baker",
        "region": "West",
        "total_sales": 15193.0,
        "monthly_breakdown": {
            "Jan": 1194.0,
            "Feb": 956.0,
            "Mar": 801.0,
            "Apr": 1998.0,
            "May": 1446.0,
            "Jun": 539.0,
            "Jul": 783.0,
            "Aug": 836.0,
            "Sep": 1819.0,
            "Oct": 1702.0,
            "Nov": 1688.0,
            "Dec": 1431.0
        },
        "categories": [
            "SPR",
            "ELE",
            "HOM",
            "CLT"
        ]
    },
    {
        "name": "Lisa Gomez",
        "region": "Central",
        "total_sales": 16569.0,
        "monthly_breakdown": {
            "Jan": 772.0,
            "Feb": 1542.0,
            "Mar": 1533.0,
            "Apr": 990.0,
            "May": 1419.0,
            "Jun": 918.0,
            "Jul": 1767.0,
            "Aug": 1143.0,
            "Sep": 1484.0,
            "Oct": 1893.0,
            "Nov": 1200.0,
            "Dec": 1908.0
        },
        "categories": [
            "BKS",
            "AUT"
        ]
    },
    {
        "name": "Jennifer Miller",
        "region": "South",
        "total_sales": 14774.0,
        "monthly_breakdown": {
            "Jan": 1142.0,
            "Feb": 1265.0,
            "Mar": 1585.0,
            "Apr": 831.0,
            "May": 1415.0,
            "Jun": 1825.0,
            "Jul": 600.0,
            "Aug": 1554.0,
            "Sep": 1363.0,
            "Oct": 987.0,
            "Nov": 776.0,
            "Dec": 1431.0
        },
        "categories": [
            "SPR"
        ]
    },
    {
        "name": "Sherri Nelson",
        "region": "South",
        "total_sales": 15388.0,
        "monthly_breakdown": {
            "Jan": 1486.0,
            "Feb": 1549.0,
            "Mar": 716.0,
            "Apr": 1642.0,
            "May": 1664.0,
            "Jun": 1667.0,
            "Jul": 1927.0,
            "Aug": 611.0,
            "Sep": 859.0,
            "Oct": 654.0,
            "Nov": 1115.0,
            "Dec": 1498.0
        },
        "categories": [
            "FUR",
            "SPR",
            "AUT",
            "HOM"
        ]
    },
    {
        "name": "Rachel Robinson",
        "region": "West",
        "total_sales": 13873.0,
        "monthly_breakdown": {
            "Jan": 946.0,
            "Feb": 1002.0,
            "Mar": 1230.0,
            "Apr": 682.0,
            "May": 565.0,
            "Jun": 1201.0,
            "Jul": 1778.0,
            "Aug": 1193.0,
            "Sep": 926.0,
            "Oct": 1845.0,
            "Nov": 1912.0,
            "Dec": 593.0
        },
        "categories": [
            "HOM",
            "FUR",
            "ELE",
            "CLT",
            "AUT"
        ]
    },
    {
        "name": "Jonathan Tran",
        "region": "East",
        "total_sales": 13793.0,
        "monthly_breakdown": {
            "Jan": 807.0,
            "Feb": 1405.0,
            "Mar": 596.0,
            "Apr": 1203.0,
            "May": 1574.0,
            "Jun": 623.0,
            "Jul": 924.0,
            "Aug": 1528.0,
            "Sep": 1012.0,
            "Oct": 1978.0,
            "Nov": 1227.0,
            "Dec": 916.0
        },
        "categories": [
            "HOM",
            "TOY"
        ]
    },
    {
        "name": "Terri Fry",
        "region": "South",
        "total_sales": 12960.0,
        "monthly_breakdown": {
            "Jan": 1899.0,
            "Feb": 1196.0,
            "Mar": 620.0,
            "Apr": 946.0,
            "May": 1887.0,
            "Jun": 861.0,
            "Jul": 830.0,
            "Aug": 1181.0,
            "Sep": 1930.0,
            "Oct": 544.0,
            "Nov": 508.0,
            "Dec": 558.0
        },
        "categories": [
            "CLT"
        ]
    },
    {
        "name": "Jose Beard",
        "region": "West",
        "total_sales": 18763.0,
        "monthly_breakdown": {
            "Jan": 1514.0,
            "Feb": 1969.0,
            "Mar": 1627.0,
            "Apr": 1816.0,
            "May": 1639.0,
            "Jun": 1717.0,
            "Jul": 1634.0,
            "Aug": 1000.0,
            "Sep": 1862.0,
            "Oct": 1097.0,
            "Nov": 1065.0,
            "Dec": 1823.0
        },
        "categories": [
            "AUT"
        ]
    },
    {
        "name": "Brian Wright",
        "region": "South",
        "total_sales": 14232.0,
        "monthly_breakdown": {
            "Jan": 1521.0,
            "Feb": 1104.0,
            "Mar": 1209.0,
            "Apr": 1572.0,
            "May": 809.0,
            "Jun": 1529.0,
            "Jul": 1196.0,
            "Aug": 919.0,
            "Sep": 1322.0,
            "Oct": 669.0,
            "Nov": 1532.0,
            "Dec": 850.0
        },
        "categories": [
            "AUT",
            "ELE"
        ]
    },
    {
        "name": "Matthew James",
        "region": "Central",
        "total_sales": 14379.0,
        "monthly_breakdown": {
            "Jan": 544.0,
            "Feb": 819.0,
            "Mar": 612.0,
            "Apr": 842.0,
            "May": 1483.0,
            "Jun": 1898.0,
            "Jul": 1428.0,
            "Aug": 1349.0,
            "Sep": 1647.0,
            "Oct": 1606.0,
            "Nov": 828.0,
            "Dec": 1323.0
        },
        "categories": [
            "AUT",
            "FUR",
            "TOY"
        ]
    },
    {
        "name": "Robert Hart",
        "region": "North",
        "total_sales": 15621.0,
        "monthly_breakdown": {
            "Jan": 1997.0,
            "Feb": 1013.0,
            "Mar": 1050.0,
            "Apr": 1855.0,
            "May": 684.0,
            "Jun": 1573.0,
            "Jul": 854.0,
            "Aug": 1036.0,
            "Sep": 1313.0,
            "Oct": 1498.0,
            "Nov": 1273.0,
            "Dec": 1475.0
        },
        "categories": [
            "TOY",
            "SPR",
            "ELE",
            "AUT",
            "HOM"
        ]
    },
    {
        "name": "Nathan Cook",
        "region": "East",
        "total_sales": 17251.0,
        "monthly_breakdown": {
            "Jan": 929.0,
            "Feb": 1975.0,
            "Mar": 1262.0,
            "Apr": 578.0,
            "May": 1065.0,
            "Jun": 1119.0,
            "Jul": 1937.0,
            "Aug": 1342.0,
            "Sep": 1918.0,
            "Oct": 1277.0,
            "Nov": 1871.0,
            "Dec": 1978.0
        },
        "categories": [
            "ELE",
            "HOM",
            "SPR",
            "AUT",
            "TOY"
        ]
    },
    {
        "name": "Teresa Bowman",
        "region": "West",
        "total_sales": 17761.0,
        "monthly_breakdown": {
            "Jan": 1926.0,
            "Feb": 1926.0,
            "Mar": 1628.0,
            "Apr": 1729.0,
            "May": 1825.0,
            "Jun": 1435.0,
            "Jul": 749.0,
            "Aug": 1809.0,
            "Sep": 678.0,
            "Oct": 1401.0,
            "Nov": 1499.0,
            "Dec": 1156.0
        },
        "categories": [
            "AUT",
            "FUR",
            "ELE",
            "HOM"
        ]
    },
    {
        "name": "Shannon Esparza",
        "region": "South",
        "total_sales": 14419.0,
        "monthly_breakdown": {
            "Jan": 1094.0,
            "Feb": 1356.0,
            "Mar": 1059.0,
            "Apr": 1183.0,
            "May": 1173.0,
            "Jun": 1312.0,
            "Jul": 813.0,
            "Aug": 524.0,
            "Sep": 1574.0,
            "Oct": 541.0,
            "Nov": 1816.0,
            "Dec": 1974.0
        },
        "categories": [
            "AUT",
            "TOY",
            "CLT",
            "ELE",
            "FUR"
        ]
    },
    {
        "name": "Ashley Kemp",
        "region": "West",
        "total_sales": 12656.0,
        "monthly_breakdown": {
            "Jan": 1339.0,
            "Feb": 1319.0,
            "Mar": 769.0,
            "Apr": 743.0,
            "May": 1484.0,
            "Jun": 921.0,
            "Jul": 1594.0,
            "Aug": 559.0,
            "Sep": 734.0,
            "Oct": 534.0,
            "Nov": 1676.0,
            "Dec": 984.0
        },
        "categories": [
            "AUT"
        ]
    },
    {
        "name": "Julia Miller",
        "region": "North",
        "total_sales": 18595.0,
        "monthly_breakdown": {
            "Jan": 1948.0,
            "Feb": 628.0,
            "Mar": 1437.0,
            "Apr": 1582.0,
            "May": 1255.0,
            "Jun": 1895.0,
            "Jul": 1543.0,
            "Aug": 1056.0,
            "Sep": 1923.0,
            "Oct": 1637.0,
            "Nov": 1727.0,
            "Dec": 1964.0
        },
        "categories": [
            "HOM",
            "TOY",
            "SPR",
            "AUT"
        ]
    },
    {
        "name": "Jessica Ortiz",
        "region": "South",
        "total_sales": 16288.0,
        "monthly_breakdown": {
            "Jan": 1761.0,
            "Feb": 1749.0,
            "Mar": 1311.0,
            "Apr": 980.0,
            "May": 1986.0,
            "Jun": 1832.0,
            "Jul": 976.0,
            "Aug": 1161.0,
            "Sep": 1340.0,
            "Oct": 810.0,
            "Nov": 1151.0,
            "Dec": 1231.0
        },
        "categories": [
            "BKS",
            "ELE"
        ]
    },
    {
        "name": "Amy Cortez",
        "region": "West",
        "total_sales": 12264.0,
        "monthly_breakdown": {
            "Jan": 962.0,
            "Feb": 601.0,
            "Mar": 659.0,
            "Apr": 614.0,
            "May": 1131.0,
            "Jun": 702.0,
            "Jul": 1216.0,
            "Aug": 1393.0,
            "Sep": 538.0,
            "Oct": 1471.0,
            "Nov": 1324.0,
            "Dec": 1653.0
        },
        "categories": [
            "HOM",
            "CLT",
            "TOY",
            "AUT"
        ]
    },
    {
        "name": "Lucas Cohen",
        "region": "Central",
        "total_sales": 13419.0,
        "monthly_breakdown": {
            "Jan": 1029.0,
            "Feb": 1187.0,
            "Mar": 802.0,
            "Apr": 1263.0,
            "May": 772.0,
            "Jun": 1530.0,
            "Jul": 1541.0,
            "Aug": 735.0,
            "Sep": 814.0,
            "Oct": 502.0,
            "Nov": 1780.0,
            "Dec": 1464.0
        },
        "categories": [
            "HOM",
            "BKS",
            "TOY",
            "CLT",
            "FUR"
        ]
    },
    {
        "name": "Susan Moran",
        "region": "North",
        "total_sales": 16075.0,
        "monthly_breakdown": {
            "Jan": 1328.0,
            "Feb": 1505.0,
            "Mar": 1860.0,
            "Apr": 1677.0,
            "May": 1556.0,
            "Jun": 1406.0,
            "Jul": 1370.0,
            "Aug": 1921.0,
            "Sep": 1011.0,
            "Oct": 594.0,
            "Nov": 619.0,
            "Dec": 1228.0
        },
        "categories": [
            "AUT",
            "HOM",
            "TOY",
            "FUR"
        ]
    },
    {
        "name": "Mary Brown",
        "region": "West",
        "total_sales": 14639.0,
        "monthly_breakdown": {
            "Jan": 811.0,
            "Feb": 1077.0,
            "Mar": 1067.0,
            "Apr": 1783.0,
            "May": 1440.0,
            "Jun": 1299.0,
            "Jul": 638.0,
            "Aug": 1472.0,
            "Sep": 676.0,
            "Oct": 1127.0,
            "Nov": 1546.0,
            "Dec": 1703.0
        },
        "categories": [
            "FUR",
            "SPR",
            "AUT",
            "CLT"
        ]
    },
    {
        "name": "Scott Diaz",
        "region": "West",
        "total_sales": 15506.0,
        "monthly_breakdown": {
            "Jan": 640.0,
            "Feb": 1553.0,
            "Mar": 1020.0,
            "Apr": 1344.0,
            "May": 1307.0,
            "Jun": 1843.0,
            "Jul": 1646.0,
            "Aug": 1989.0,
            "Sep": 1615.0,
            "Oct": 585.0,
            "Nov": 1322.0,
            "Dec": 642.0
        },
        "categories": [
            "AUT"
        ]
    },
    {
        "name": "Jennifer Mcclain",
        "region": "Central",
        "total_sales": 14771.0,
        "monthly_breakdown": {
            "Jan": 1589.0,
            "Feb": 1261.0,
            "Mar": 817.0,
            "Apr": 1775.0,
            "May": 1307.0,
            "Jun": 1708.0,
            "Jul": 1905.0,
            "Aug": 1287.0,
            "Sep": 609.0,
            "Oct": 635.0,
            "Nov": 1181.0,
            "Dec": 697.0
        },
        "categories": [
            "ELE",
            "TOY",
            "FUR",
            "AUT"
        ]
    },
    {
        "name": "Brad Rodriguez",
        "region": "Central",
        "total_sales": 15055.0,
        "monthly_breakdown": {
            "Jan": 1116.0,
            "Feb": 1403.0,
            "Mar": 1715.0,
            "Apr": 794.0,
            "May": 892.0,
            "Jun": 1993.0,
            "Jul": 1707.0,
            "Aug": 1177.0,
            "Sep": 721.0,
            "Oct": 922.0,
            "Nov": 952.0,
            "Dec": 1663.0
        },
        "categories": [
            "FUR",
            "ELE"
        ]
    },
    {
        "name": "Hayden Ramirez MD",
        "region": "Central",
        "total_sales": 15461.0,
        "monthly_breakdown": {
            "Jan": 1574.0,
            "Feb": 613.0,
            "Mar": 912.0,
            "Apr": 1456.0,
            "May": 1955.0,
            "Jun": 1590.0,
            "Jul": 806.0,
            "Aug": 780.0,
            "Sep": 1612.0,
            "Oct": 1202.0,
            "Nov": 1569.0,
            "Dec": 1392.0
        },
        "categories": [
            "HOM",
            "TOY",
            "AUT"
        ]
    },
    {
        "name": "Timothy Smith",
        "region": "South",
        "total_sales": 13949.0,
        "monthly_breakdown": {
            "Jan": 1012.0,
            "Feb": 1049.0,
            "Mar": 1197.0,
            "Apr": 1249.0,
            "May": 1156.0,
            "Jun": 1220.0,
            "Jul": 1163.0,
            "Aug": 958.0,
            "Sep": 720.0,
            "Oct": 1764.0,
            "Nov": 1042.0,
            "Dec": 1419.0
        },
        "categories": [
            "BKS",
            "CLT"
        ]
    },
    {
        "name": "Amanda Moss",
        "region": "East",
        "total_sales": 16421.0,
        "monthly_breakdown": {
            "Jan": 1738.0,
            "Feb": 1279.0,
            "Mar": 560.0,
            "Apr": 1506.0,
            "May": 1642.0,
            "Jun": 1980.0,
            "Jul": 691.0,
            "Aug": 1504.0,
            "Sep": 1936.0,
            "Oct": 1633.0,
            "Nov": 1440.0,
            "Dec": 512.0
        },
        "categories": [
            "HOM"
        ]
    },
    {
        "name": "Mr. Justin Galloway",
        "region": "North",
        "total_sales": 15055.0,
        "monthly_breakdown": {
            "Jan": 1777.0,
            "Feb": 1520.0,
            "Mar": 698.0,
            "Apr": 1522.0,
            "May": 1107.0,
            "Jun": 816.0,
            "Jul": 1532.0,
            "Aug": 1309.0,
            "Sep": 659.0,
            "Oct": 1115.0,
            "Nov": 1590.0,
            "Dec": 1410.0
        },
        "categories": [
            "AUT",
            "ELE",
            "TOY",
            "SPR"
        ]
    },
    {
        "name": "Christopher Jones",
        "region": "South",
        "total_sales": 14506.0,
        "monthly_breakdown": {
            "Jan": 896.0,
            "Feb": 1131.0,
            "Mar": 772.0,
            "Apr": 1422.0,
            "May": 1347.0,
            "Jun": 702.0,
            "Jul": 680.0,
            "Aug": 1771.0,
            "Sep": 1980.0,
            "Oct": 1898.0,
            "Nov": 1214.0,
            "Dec": 693.0
        },
        "categories": [
            "BKS",
            "HOM"
        ]
    },
    {
        "name": "Jeffery Pollard",
        "region": "East",
        "total_sales": 14589.0,
        "monthly_breakdown": {
            "Jan": 1092.0,
            "Feb": 1996.0,
            "Mar": 770.0,
            "Apr": 1413.0,
            "May": 1578.0,
            "Jun": 1122.0,
            "Jul": 954.0,
            "Aug": 568.0,
            "Sep": 1059.0,
            "Oct": 1819.0,
            "Nov": 1470.0,
            "Dec": 748.0
        },
        "categories": [
            "HOM",
            "AUT",
            "FUR"
        ]
    },
    {
        "name": "James Morgan",
        "region": "West",
        "total_sales": 12820.0,
        "monthly_breakdown": {
            "Jan": 1371.0,
            "Feb": 906.0,
            "Mar": 620.0,
            "Apr": 1164.0,
            "May": 1130.0,
            "Jun": 1206.0,
            "Jul": 1210.0,
            "Aug": 1001.0,
            "Sep": 986.0,
            "Oct": 1424.0,
            "Nov": 807.0,
            "Dec": 995.0
        },
        "categories": [
            "SPR",
            "CLT",
            "TOY",
            "FUR",
            "HOM"
        ]
    },
    {
        "name": "Jacob Mitchell",
        "region": "South",
        "total_sales": 12127.0,
        "monthly_breakdown": {
            "Jan": 1462.0,
            "Feb": 838.0,
            "Mar": 1258.0,
            "Apr": 1308.0,
            "May": 802.0,
            "Jun": 582.0,
            "Jul": 1776.0,
            "Aug": 569.0,
            "Sep": 551.0,
            "Oct": 877.0,
            "Nov": 678.0,
            "Dec": 1426.0
        },
        "categories": [
            "CLT"
        ]
    },
    {
        "name": "Anthony Higgins",
        "region": "East",
        "total_sales": 16403.0,
        "monthly_breakdown": {
            "Jan": 1056.0,
            "Feb": 669.0,
            "Mar": 583.0,
            "Apr": 1666.0,
            "May": 1786.0,
            "Jun": 931.0,
            "Jul": 1548.0,
            "Aug": 1683.0,
            "Sep": 1659.0,
            "Oct": 1925.0,
            "Nov": 1194.0,
            "Dec": 1703.0
        },
        "categories": [
            "BKS",
            "TOY",
            "SPR",
            "ELE",
            "CLT"
        ]
    },
    {
        "name": "Miranda James",
        "region": "East",
        "total_sales": 16021.0,
        "monthly_breakdown": {
            "Jan": 1640.0,
            "Feb": 1204.0,
            "Mar": 1272.0,
            "Apr": 663.0,
            "May": 1039.0,
            "Jun": 1532.0,
            "Jul": 1856.0,
            "Aug": 1540.0,
            "Sep": 1918.0,
            "Oct": 952.0,
            "Nov": 561.0,
            "Dec": 1844.0
        },
        "categories": [
            "CLT"
        ]
    },
    {
        "name": "Sherry Johnson",
        "region": "East",
        "total_sales": 14048.0,
        "monthly_breakdown": {
            "Jan": 534.0,
            "Feb": 1771.0,
            "Mar": 979.0,
            "Apr": 1352.0,
            "May": 1253.0,
            "Jun": 1374.0,
            "Jul": 1161.0,
            "Aug": 1475.0,
            "Sep": 986.0,
            "Oct": 645.0,
            "Nov": 1938.0,
            "Dec": 580.0
        },
        "categories": [
            "ELE",
            "TOY",
            "AUT",
            "CLT",
            "SPR"
        ]
    },
    {
        "name": "Benjamin Duncan",
        "region": "South",
        "total_sales": 16784.0,
        "monthly_breakdown": {
            "Jan": 1771.0,
            "Feb": 1905.0,
            "Mar": 828.0,
            "Apr": 710.0,
            "May": 1709.0,
            "Jun": 1645.0,
            "Jul": 882.0,
            "Aug": 585.0,
            "Sep": 1634.0,
            "Oct": 1773.0,
            "Nov": 1364.0,
            "Dec": 1978.0
        },
        "categories": [
            "AUT",
            "TOY"
        ]
    },
    {
        "name": "Jamie Freeman",
        "region": "West",
        "total_sales": 13654.0,
        "monthly_breakdown": {
            "Jan": 1642.0,
            "Feb": 616.0,
            "Mar": 636.0,
            "Apr": 1335.0,
            "May": 1409.0,
            "Jun": 760.0,
            "Jul": 803.0,
            "Aug": 1529.0,
            "Sep": 1107.0,
            "Oct": 1366.0,
            "Nov": 1935.0,
            "Dec": 516.0
        },
        "categories": [
            "CLT",
            "AUT",
            "BKS"
        ]
    },
    {
        "name": "Anna Hubbard",
        "region": "North",
        "total_sales": 17150.0,
        "monthly_breakdown": {
            "Jan": 1565.0,
            "Feb": 1843.0,
            "Mar": 1381.0,
            "Apr": 1374.0,
            "May": 816.0,
            "Jun": 1119.0,
            "Jul": 1190.0,
            "Aug": 1996.0,
            "Sep": 953.0,
            "Oct": 1875.0,
            "Nov": 1928.0,
            "Dec": 1110.0
        },
        "categories": [
            "CLT",
            "FUR"
        ]
    },
    {
        "name": "Rachel Jones",
        "region": "Central",
        "total_sales": 16157.0,
        "monthly_breakdown": {
            "Jan": 1780.0,
            "Feb": 796.0,
            "Mar": 1583.0,
            "Apr": 1769.0,
            "May": 750.0,
            "Jun": 1778.0,
            "Jul": 1465.0,
            "Aug": 1934.0,
            "Sep": 1523.0,
            "Oct": 569.0,
            "Nov": 1374.0,
            "Dec": 836.0
        },
        "categories": [
            "TOY",
            "CLT",
            "AUT",
            "FUR",
            "ELE"
        ]
    },
    {
        "name": "Phillip Harrington",
        "region": "North",
        "total_sales": 15385.0,
        "monthly_breakdown": {
            "Jan": 1840.0,
            "Feb": 718.0,
            "Mar": 919.0,
            "Apr": 1340.0,
            "May": 1276.0,
            "Jun": 1545.0,
            "Jul": 1551.0,
            "Aug": 1547.0,
            "Sep": 1205.0,
            "Oct": 646.0,
            "Nov": 1109.0,
            "Dec": 1689.0
        },
        "categories": [
            "SPR",
            "CLT",
            "HOM",
            "AUT",
            "BKS"
        ]
    },
    {
        "name": "Heather Salazar",
        "region": "West",
        "total_sales": 13424.0,
        "monthly_breakdown": {
            "Jan": 1179.0,
            "Feb": 1856.0,
            "Mar": 669.0,
            "Apr": 1140.0,
            "May": 1421.0,
            "Jun": 1478.0,
            "Jul": 824.0,
            "Aug": 1311.0,
            "Sep": 1186.0,
            "Oct": 989.0,
            "Nov": 505.0,
            "Dec": 866.0
        },
        "categories": [
            "AUT",
            "ELE"
        ]
    },
    {
        "name": "Kelly Phillips",
        "region": "South",
        "total_sales": 14680.0,
        "monthly_breakdown": {
            "Jan": 885.0,
            "Feb": 1513.0,
            "Mar": 1698.0,
            "Apr": 721.0,
            "May": 1125.0,
            "Jun": 1131.0,
            "Jul": 745.0,
            "Aug": 1897.0,
            "Sep": 857.0,
            "Oct": 1505.0,
            "Nov": 1252.0,
            "Dec": 1351.0
        },
        "categories": [
            "ELE"
        ]
    },
    {
        "name": "Benjamin Merritt",
        "region": "Central",
        "total_sales": 14489.0,
        "monthly_breakdown": {
            "Jan": 1277.0,
            "Feb": 1891.0,
            "Mar": 1592.0,
            "Apr": 1529.0,
            "May": 1819.0,
            "Jun": 779.0,
            "Jul": 1180.0,
            "Aug": 531.0,
            "Sep": 1762.0,
            "Oct": 503.0,
            "Nov": 997.0,
            "Dec": 629.0
        },
        "categories": [
            "FUR",
            "SPR",
            "AUT",
            "ELE"
        ]
    },
    {
        "name": "Christopher Duncan",
        "region": "Central",
        "total_sales": 14666.0,
        "monthly_breakdown": {
            "Jan": 675.0,
            "Feb": 1739.0,
            "Mar": 1962.0,
            "Apr": 1398.0,
            "May": 713.0,
            "Jun": 915.0,
            "Jul": 1132.0,
            "Aug": 1115.0,
            "Sep": 767.0,
            "Oct": 1145.0,
            "Nov": 1714.0,
            "Dec": 1391.0
        },
        "categories": [
            "ELE",
            "CLT"
        ]
    },
    {
        "name": "Glen Gray",
        "region": "South",
        "total_sales": 13457.0,
        "monthly_breakdown": {
            "Jan": 703.0,
            "Feb": 774.0,
            "Mar": 1524.0,
            "Apr": 657.0,
            "May": 792.0,
            "Jun": 1196.0,
            "Jul": 1994.0,
            "Aug": 1686.0,
            "Sep": 1109.0,
            "Oct": 1112.0,
            "Nov": 919.0,
            "Dec": 991.0
        },
        "categories": [
            "BKS",
            "AUT"
        ]
    },
    {
        "name": "Curtis Campbell",
        "region": "North",
        "total_sales": 13435.0,
        "monthly_breakdown": {
            "Jan": 977.0,
            "Feb": 573.0,
            "Mar": 1797.0,
            "Apr": 720.0,
            "May": 1837.0,
            "Jun": 1778.0,
            "Jul": 503.0,
            "Aug": 759.0,
            "Sep": 1009.0,
            "Oct": 1662.0,
            "Nov": 766.0,
            "Dec": 1054.0
        },
        "categories": [
            "FUR",
            "TOY",
            "BKS",
            "SPR"
        ]
    },
    {
        "name": "Erin Hampton",
        "region": "Central",
        "total_sales": 12878.0,
        "monthly_breakdown": {
            "Jan": 1028.0,
            "Feb": 1512.0,
            "Mar": 1192.0,
            "Apr": 523.0,
            "May": 684.0,
            "Jun": 1003.0,
            "Jul": 1308.0,
            "Aug": 1241.0,
            "Sep": 977.0,
            "Oct": 1082.0,
            "Nov": 1067.0,
            "Dec": 1261.0
        },
        "categories": [
            "HOM"
        ]
    },
    {
        "name": "Jessica Cisneros DVM",
        "region": "North",
        "total_sales": 15259.0,
        "monthly_breakdown": {
            "Jan": 550.0,
            "Feb": 1559.0,
            "Mar": 1467.0,
            "Apr": 1370.0,
            "May": 1323.0,
            "Jun": 1553.0,
            "Jul": 1953.0,
            "Aug": 1485.0,
            "Sep": 663.0,
            "Oct": 1773.0,
            "Nov": 524.0,
            "Dec": 1039.0
        },
        "categories": [
            "CLT",
            "ELE",
            "TOY",
            "HOM",
            "FUR"
        ]
    },
    {
        "name": "Justin Adams",
        "region": "North",
        "total_sales": 16229.0,
        "monthly_breakdown": {
            "Jan": 1570.0,
            "Feb": 1660.0,
            "Mar": 1956.0,
            "Apr": 1680.0,
            "May": 737.0,
            "Jun": 826.0,
            "Jul": 1725.0,
            "Aug": 912.0,
            "Sep": 564.0,
            "Oct": 1400.0,
            "Nov": 1808.0,
            "Dec": 1391.0
        },
        "categories": [
            "ELE",
            "BKS",
            "HOM"
        ]
    },
    {
        "name": "Michael Mitchell",
        "region": "South",
        "total_sales": 14057.0,
        "monthly_breakdown": {
            "Jan": 1167.0,
            "Feb": 1863.0,
            "Mar": 928.0,
            "Apr": 1643.0,
            "May": 1503.0,
            "Jun": 1124.0,
            "Jul": 815.0,
            "Aug": 1231.0,
            "Sep": 511.0,
            "Oct": 1313.0,
            "Nov": 781.0,
            "Dec": 1178.0
        },
        "categories": [
            "FUR",
            "AUT"
        ]
    },
    {
        "name": "Erik Nunez",
        "region": "East",
        "total_sales": 14875.0,
        "monthly_breakdown": {
            "Jan": 1499.0,
            "Feb": 1167.0,
            "Mar": 839.0,
            "Apr": 1429.0,
            "May": 1578.0,
            "Jun": 873.0,
            "Jul": 724.0,
            "Aug": 1956.0,
            "Sep": 866.0,
            "Oct": 1537.0,
            "Nov": 1830.0,
            "Dec": 577.0
        },
        "categories": [
            "BKS",
            "FUR"
        ]
    },
    {
        "name": "Timothy Townsend",
        "region": "North",
        "total_sales": 14860.0,
        "monthly_breakdown": {
            "Jan": 1084.0,
            "Feb": 1171.0,
            "Mar": 788.0,
            "Apr": 1137.0,
            "May": 1459.0,
            "Jun": 1992.0,
            "Jul": 1042.0,
            "Aug": 1035.0,
            "Sep": 929.0,
            "Oct": 1333.0,
            "Nov": 1995.0,
            "Dec": 895.0
        },
        "categories": [
            "ELE",
            "SPR"
        ]
    },
    {
        "name": "Steven Walker",
        "region": "East",
        "total_sales": 12577.0,
        "monthly_breakdown": {
            "Jan": 745.0,
            "Feb": 842.0,
            "Mar": 573.0,
            "Apr": 1054.0,
            "May": 912.0,
            "Jun": 1039.0,
            "Jul": 1705.0,
            "Aug": 1499.0,
            "Sep": 846.0,
            "Oct": 584.0,
            "Nov": 1378.0,
            "Dec": 1400.0
        },
        "categories": [
            "BKS",
            "FUR"
        ]
    },
    {
        "name": "James Keith",
        "region": "West",
        "total_sales": 15859.0,
        "monthly_breakdown": {
            "Jan": 1276.0,
            "Feb": 778.0,
            "Mar": 1396.0,
            "Apr": 1367.0,
            "May": 1376.0,
            "Jun": 1796.0,
            "Jul": 1777.0,
            "Aug": 1587.0,
            "Sep": 1701.0,
            "Oct": 645.0,
            "Nov": 656.0,
            "Dec": 1504.0
        },
        "categories": [
            "CLT",
            "FUR"
        ]
    },
    {
        "name": "Matthew Johnson",
        "region": "South",
        "total_sales": 16910.0,
        "monthly_breakdown": {
            "Jan": 1659.0,
            "Feb": 1724.0,
            "Mar": 1340.0,
            "Apr": 869.0,
            "May": 1234.0,
            "Jun": 1440.0,
            "Jul": 1647.0,
            "Aug": 1644.0,
            "Sep": 1446.0,
            "Oct": 1618.0,
            "Nov": 1560.0,
            "Dec": 729.0
        },
        "categories": [
            "AUT",
            "ELE",
            "CLT",
            "HOM"
        ]
    },
    {
        "name": "Kelly Rodriguez",
        "region": "East",
        "total_sales": 16955.0,
        "monthly_breakdown": {
            "Jan": 1248.0,
            "Feb": 1060.0,
            "Mar": 991.0,
            "Apr": 1961.0,
            "May": 1911.0,
            "Jun": 1737.0,
            "Jul": 1790.0,
            "Aug": 1123.0,
            "Sep": 1018.0,
            "Oct": 1295.0,
            "Nov": 1422.0,
            "Dec": 1399.0
        },
        "categories": [
            "ELE",
            "BKS",
            "TOY",
            "SPR",
            "AUT"
        ]
    },
    {
        "name": "Crystal Anderson",
        "region": "South",
        "total_sales": 16390.0,
        "monthly_breakdown": {
            "Jan": 734.0,
            "Feb": 1629.0,
            "Mar": 1926.0,
            "Apr": 1437.0,
            "May": 1513.0,
            "Jun": 1306.0,
            "Jul": 1643.0,
            "Aug": 1944.0,
            "Sep": 1258.0,
            "Oct": 1304.0,
            "Nov": 896.0,
            "Dec": 800.0
        },
        "categories": [
            "AUT",
            "HOM",
            "ELE",
            "SPR",
            "TOY"
        ]
    },
    {
        "name": "Robert Giles",
        "region": "Central",
        "total_sales": 15534.0,
        "monthly_breakdown": {
            "Jan": 1561.0,
            "Feb": 1701.0,
            "Mar": 1530.0,
            "Apr": 1457.0,
            "May": 647.0,
            "Jun": 884.0,
            "Jul": 572.0,
            "Aug": 1714.0,
            "Sep": 1996.0,
            "Oct": 1685.0,
            "Nov": 1045.0,
            "Dec": 742.0
        },
        "categories": [
            "SPR",
            "FUR"
        ]
    },
    {
        "name": "Scott Harvey",
        "region": "North",
        "total_sales": 15405.0,
        "monthly_breakdown": {
            "Jan": 1967.0,
            "Feb": 1205.0,
            "Mar": 1338.0,
            "Apr": 706.0,
            "May": 773.0,
            "Jun": 1730.0,
            "Jul": 585.0,
            "Aug": 1771.0,
            "Sep": 923.0,
            "Oct": 724.0,
            "Nov": 1934.0,
            "Dec": 1749.0
        },
        "categories": [
            "FUR",
            "ELE",
            "HOM",
            "TOY"
        ]
    },
    {
        "name": "Jake Decker",
        "region": "North",
        "total_sales": 15118.0,
        "monthly_breakdown": {
            "Jan": 1174.0,
            "Feb": 1880.0,
            "Mar": 1602.0,
            "Apr": 1515.0,
            "May": 1092.0,
            "Jun": 509.0,
            "Jul": 724.0,
            "Aug": 1367.0,
            "Sep": 1511.0,
            "Oct": 1729.0,
            "Nov": 922.0,
            "Dec": 1093.0
        },
        "categories": [
            "ELE",
            "CLT",
            "TOY",
            "BKS"
        ]
    },
    {
        "name": "Kimberly Adams",
        "region": "West",
        "total_sales": 13013.0,
        "monthly_breakdown": {
            "Jan": 791.0,
            "Feb": 645.0,
            "Mar": 887.0,
            "Apr": 653.0,
            "May": 1307.0,
            "Jun": 913.0,
            "Jul": 1767.0,
            "Aug": 1656.0,
            "Sep": 1376.0,
            "Oct": 652.0,
            "Nov": 787.0,
            "Dec": 1579.0
        },
        "categories": [
            "FUR",
            "BKS",
            "CLT",
            "ELE",
            "AUT"
        ]
    },
    {
        "name": "Jesse Ochoa",
        "region": "East",
        "total_sales": 17534.0,
        "monthly_breakdown": {
            "Jan": 1320.0,
            "Feb": 1834.0,
            "Mar": 1710.0,
            "Apr": 1858.0,
            "May": 517.0,
            "Jun": 1196.0,
            "Jul": 1755.0,
            "Aug": 1744.0,
            "Sep": 1527.0,
            "Oct": 592.0,
            "Nov": 1825.0,
            "Dec": 1656.0
        },
        "categories": [
            "CLT",
            "ELE"
        ]
    },
    {
        "name": "Katrina Smith",
        "region": "East",
        "total_sales": 16013.0,
        "monthly_breakdown": {
            "Jan": 1139.0,
            "Feb": 895.0,
            "Mar": 964.0,
            "Apr": 1917.0,
            "May": 1321.0,
            "Jun": 1785.0,
            "Jul": 1181.0,
            "Aug": 1680.0,
            "Sep": 1397.0,
            "Oct": 960.0,
            "Nov": 1569.0,
            "Dec": 1205.0
        },
        "categories": [
            "TOY",
            "CLT",
            "ELE",
            "SPR"
        ]
    },
    {
        "name": "David Robertson",
        "region": "South",
        "total_sales": 14843.0,
        "monthly_breakdown": {
            "Jan": 979.0,
            "Feb": 1148.0,
            "Mar": 1636.0,
            "Apr": 1735.0,
            "May": 970.0,
            "Jun": 1200.0,
            "Jul": 1634.0,
            "Aug": 510.0,
            "Sep": 1540.0,
            "Oct": 1562.0,
            "Nov": 1127.0,
            "Dec": 802.0
        },
        "categories": [
            "AUT"
        ]
    },
    {
        "name": "Amy Hamilton",
        "region": "West",
        "total_sales": 17563.0,
        "monthly_breakdown": {
            "Jan": 709.0,
            "Feb": 1878.0,
            "Mar": 1523.0,
            "Apr": 1261.0,
            "May": 1112.0,
            "Jun": 1652.0,
            "Jul": 1375.0,
            "Aug": 1927.0,
            "Sep": 1658.0,
            "Oct": 1727.0,
            "Nov": 1080.0,
            "Dec": 1661.0
        },
        "categories": [
            "AUT",
            "TOY",
            "HOM",
            "BKS",
            "SPR"
        ]
    },
    {
        "name": "Charles Mcdonald",
        "region": "North",
        "total_sales": 14895.0,
        "monthly_breakdown": {
            "Jan": 1307.0,
            "Feb": 1791.0,
            "Mar": 1263.0,
            "Apr": 637.0,
            "May": 1282.0,
            "Jun": 1016.0,
            "Jul": 1567.0,
            "Aug": 1125.0,
            "Sep": 1340.0,
            "Oct": 1751.0,
            "Nov": 1158.0,
            "Dec": 658.0
        },
        "categories": [
            "FUR",
            "BKS",
            "ELE",
            "HOM",
            "SPR"
        ]
    },
    {
        "name": "Mrs. Julie Banks",
        "region": "South",
        "total_sales": 13666.0,
        "monthly_breakdown": {
            "Jan": 675.0,
            "Feb": 1405.0,
            "Mar": 1699.0,
            "Apr": 1968.0,
            "May": 761.0,
            "Jun": 1245.0,
            "Jul": 1781.0,
            "Aug": 1130.0,
            "Sep": 516.0,
            "Oct": 1198.0,
            "Nov": 627.0,
            "Dec": 661.0
        },
        "categories": [
            "ELE",
            "CLT",
            "FUR"
        ]
    },
    {
        "name": "Seth Fletcher",
        "region": "North",
        "total_sales": 15911.0,
        "monthly_breakdown": {
            "Jan": 1180.0,
            "Feb": 679.0,
            "Mar": 1212.0,
            "Apr": 664.0,
            "May": 1408.0,
            "Jun": 1935.0,
            "Jul": 1873.0,
            "Aug": 1970.0,
            "Sep": 818.0,
            "Oct": 1390.0,
            "Nov": 791.0,
            "Dec": 1991.0
        },
        "categories": [
            "BKS",
            "FUR",
            "ELE",
            "SPR",
            "CLT"
        ]
    },
    {
        "name": "Elizabeth Johnson",
        "region": "North",
        "total_sales": 15312.0,
        "monthly_breakdown": {
            "Jan": 861.0,
            "Feb": 1038.0,
            "Mar": 1167.0,
            "Apr": 1099.0,
            "May": 1833.0,
            "Jun": 1809.0,
            "Jul": 885.0,
            "Aug": 1010.0,
            "Sep": 1644.0,
            "Oct": 765.0,
            "Nov": 1509.0,
            "Dec": 1692.0
        },
        "categories": [
            "ELE",
            "SPR",
            "CLT",
            "FUR"
        ]
    },
    {
        "name": "Richard Pruitt",
        "region": "South",
        "total_sales": 18121.0,
        "monthly_breakdown": {
            "Jan": 900.0,
            "Feb": 1803.0,
            "Mar": 1711.0,
            "Apr": 1994.0,
            "May": 570.0,
            "Jun": 1490.0,
            "Jul": 1855.0,
            "Aug": 1952.0,
            "Sep": 1917.0,
            "Oct": 1826.0,
            "Nov": 1568.0,
            "Dec": 535.0
        },
        "categories": [
            "FUR",
            "ELE"
        ]
    },
    {
        "name": "Juan Lee",
        "region": "North",
        "total_sales": 15462.0,
        "monthly_breakdown": {
            "Jan": 1273.0,
            "Feb": 1431.0,
            "Mar": 564.0,
            "Apr": 1579.0,
            "May": 785.0,
            "Jun": 1603.0,
            "Jul": 1678.0,
            "Aug": 1845.0,
            "Sep": 549.0,
            "Oct": 1758.0,
            "Nov": 1461.0,
            "Dec": 936.0
        },
        "categories": [
            "HOM",
            "SPR",
            "FUR",
            "AUT",
            "BKS"
        ]
    },
    {
        "name": "Dr. Carol Davenport",
        "region": "West",
        "total_sales": 15614.0,
        "monthly_breakdown": {
            "Jan": 573.0,
            "Feb": 925.0,
            "Mar": 1559.0,
            "Apr": 615.0,
            "May": 1235.0,
            "Jun": 1778.0,
            "Jul": 1940.0,
            "Aug": 1662.0,
            "Sep": 1197.0,
            "Oct": 1750.0,
            "Nov": 1786.0,
            "Dec": 594.0
        },
        "categories": [
            "CLT",
            "FUR",
            "SPR"
        ]
    },
    {
        "name": "Joseph Long",
        "region": "North",
        "total_sales": 17166.0,
        "monthly_breakdown": {
            "Jan": 1566.0,
            "Feb": 834.0,
            "Mar": 1906.0,
            "Apr": 745.0,
            "May": 1902.0,
            "Jun": 1817.0,
            "Jul": 1966.0,
            "Aug": 1810.0,
            "Sep": 1186.0,
            "Oct": 598.0,
            "Nov": 1193.0,
            "Dec": 1643.0
        },
        "categories": [
            "SPR",
            "CLT",
            "BKS",
            "FUR"
        ]
    },
    {
        "name": "Tina Bailey",
        "region": "Central",
        "total_sales": 15726.0,
        "monthly_breakdown": {
            "Jan": 797.0,
            "Feb": 1856.0,
            "Mar": 1164.0,
            "Apr": 1943.0,
            "May": 699.0,
            "Jun": 537.0,
            "Jul": 893.0,
            "Aug": 1757.0,
            "Sep": 1884.0,
            "Oct": 1847.0,
            "Nov": 1256.0,
            "Dec": 1093.0
        },
        "categories": [
            "ELE",
            "FUR",
            "TOY",
            "CLT"
        ]
    },
    {
        "name": "Breanna Wilcox",
        "region": "West",
        "total_sales": 15591.0,
        "monthly_breakdown": {
            "Jan": 998.0,
            "Feb": 952.0,
            "Mar": 1671.0,
            "Apr": 1907.0,
            "May": 1572.0,
            "Jun": 545.0,
            "Jul": 882.0,
            "Aug": 1828.0,
            "Sep": 1770.0,
            "Oct": 1725.0,
            "Nov": 858.0,
            "Dec": 883.0
        },
        "categories": [
            "AUT"
        ]
    },
    {
        "name": "Roger Blake",
        "region": "South",
        "total_sales": 15727.0,
        "monthly_breakdown": {
            "Jan": 1069.0,
            "Feb": 1192.0,
            "Mar": 1000.0,
            "Apr": 1075.0,
            "May": 1318.0,
            "Jun": 1340.0,
            "Jul": 1270.0,
            "Aug": 1805.0,
            "Sep": 789.0,
            "Oct": 1460.0,
            "Nov": 1688.0,
            "Dec": 1721.0
        },
        "categories": [
            "CLT"
        ]
    },
    {
        "name": "Terry Johnson",
        "region": "East",
        "total_sales": 15850.0,
        "monthly_breakdown": {
            "Jan": 1101.0,
            "Feb": 501.0,
            "Mar": 1542.0,
            "Apr": 1855.0,
            "May": 621.0,
            "Jun": 1906.0,
            "Jul": 1949.0,
            "Aug": 1651.0,
            "Sep": 761.0,
            "Oct": 1666.0,
            "Nov": 703.0,
            "Dec": 1594.0
        },
        "categories": [
            "AUT",
            "ELE",
            "TOY"
        ]
    },
    {
        "name": "Christopher Stafford",
        "region": "West",
        "total_sales": 18527.0,
        "monthly_breakdown": {
            "Jan": 1886.0,
            "Feb": 1733.0,
            "Mar": 1180.0,
            "Apr": 1252.0,
            "May": 1727.0,
            "Jun": 1638.0,
            "Jul": 1580.0,
            "Aug": 1525.0,
            "Sep": 1564.0,
            "Oct": 1748.0,
            "Nov": 944.0,
            "Dec": 1750.0
        },
        "categories": [
            "FUR",
            "HOM",
            "TOY"
        ]
    },
    {
        "name": "Ryan Pollard",
        "region": "North",
        "total_sales": 16372.0,
        "monthly_breakdown": {
            "Jan": 1563.0,
            "Feb": 1458.0,
            "Mar": 1034.0,
            "Apr": 571.0,
            "May": 1733.0,
            "Jun": 1742.0,
            "Jul": 502.0,
            "Aug": 1916.0,
            "Sep": 1072.0,
            "Oct": 1695.0,
            "Nov": 1871.0,
            "Dec": 1215.0
        },
        "categories": [
            "HOM"
        ]
    },
    {
        "name": "Terry Kelly",
        "region": "North",
        "total_sales": 16475.0,
        "monthly_breakdown": {
            "Jan": 1258.0,
            "Feb": 1910.0,
            "Mar": 947.0,
            "Apr": 1804.0,
            "May": 1480.0,
            "Jun": 1957.0,
            "Jul": 1718.0,
            "Aug": 666.0,
            "Sep": 958.0,
            "Oct": 1627.0,
            "Nov": 791.0,
            "Dec": 1359.0
        },
        "categories": [
            "BKS"
        ]
    },
    {
        "name": "Mr. Jeff Frazier",
        "region": "Central",
        "total_sales": 14651.0,
        "monthly_breakdown": {
            "Jan": 1228.0,
            "Feb": 990.0,
            "Mar": 1172.0,
            "Apr": 1575.0,
            "May": 964.0,
            "Jun": 1134.0,
            "Jul": 848.0,
            "Aug": 1926.0,
            "Sep": 712.0,
            "Oct": 1376.0,
            "Nov": 822.0,
            "Dec": 1904.0
        },
        "categories": [
            "HOM",
            "ELE",
            "FUR"
        ]
    },
    {
        "name": "Joseph Powers",
        "region": "West",
        "total_sales": 15057.0,
        "monthly_breakdown": {
            "Jan": 1242.0,
            "Feb": 1111.0,
            "Mar": 1059.0,
            "Apr": 540.0,
            "May": 1784.0,
            "Jun": 1039.0,
            "Jul": 1719.0,
            "Aug": 1823.0,
            "Sep": 869.0,
            "Oct": 1085.0,
            "Nov": 1845.0,
            "Dec": 941.0
        },
        "categories": [
            "BKS"
        ]
    },
    {
        "name": "Denise Burch",
        "region": "North",
        "total_sales": 15374.0,
        "monthly_breakdown": {
            "Jan": 1562.0,
            "Feb": 940.0,
            "Mar": 1563.0,
            "Apr": 1107.0,
            "May": 1577.0,
            "Jun": 1454.0,
            "Jul": 1726.0,
            "Aug": 1552.0,
            "Sep": 614.0,
            "Oct": 968.0,
            "Nov": 795.0,
            "Dec": 1516.0
        },
        "categories": [
            "SPR",
            "BKS",
            "AUT",
            "ELE"
        ]
    },
    {
        "name": "Michael Robinson",
        "region": "Central",
        "total_sales": 11065.0,
        "monthly_breakdown": {
            "Jan": 914.0,
            "Feb": 1130.0,
            "Mar": 745.0,
            "Apr": 1042.0,
            "May": 1950.0,
            "Jun": 655.0,
            "Jul": 545.0,
            "Aug": 531.0,
            "Sep": 1357.0,
            "Oct": 955.0,
            "Nov": 642.0,
            "Dec": 599.0
        },
        "categories": [
            "BKS",
            "SPR",
            "FUR",
            "CLT"
        ]
    },
    {
        "name": "Holly Miller",
        "region": "Central",
        "total_sales": 16286.0,
        "monthly_breakdown": {
            "Jan": 1399.0,
            "Feb": 1156.0,
            "Mar": 1352.0,
            "Apr": 1470.0,
            "May": 1335.0,
            "Jun": 513.0,
            "Jul": 1824.0,
            "Aug": 1832.0,
            "Sep": 1767.0,
            "Oct": 1065.0,
            "Nov": 1992.0,
            "Dec": 581.0
        },
        "categories": [
            "BKS",
            "ELE",
            "FUR",
            "HOM"
        ]
    },
    {
        "name": "Jennifer White",
        "region": "South",
        "total_sales": 13871.0,
        "monthly_breakdown": {
            "Jan": 796.0,
            "Feb": 1395.0,
            "Mar": 800.0,
            "Apr": 865.0,
            "May": 1977.0,
            "Jun": 1188.0,
            "Jul": 1694.0,
            "Aug": 927.0,
            "Sep": 510.0,
            "Oct": 1497.0,
            "Nov": 666.0,
            "Dec": 1556.0
        },
        "categories": [
            "AUT",
            "HOM",
            "FUR"
        ]
    },
    {
        "name": "Colleen Sanders",
        "region": "South",
        "total_sales": 14542.0,
        "monthly_breakdown": {
            "Jan": 841.0,
            "Feb": 1624.0,
            "Mar": 1105.0,
            "Apr": 932.0,
            "May": 1666.0,
            "Jun": 1492.0,
            "Jul": 1971.0,
            "Aug": 1408.0,
            "Sep": 1263.0,
            "Oct": 757.0,
            "Nov": 784.0,
            "Dec": 699.0
        },
        "categories": [
            "SPR",
            "FUR",
            "HOM",
            "CLT",
            "TOY"
        ]
    },
    {
        "name": "Justin Garcia",
        "region": "Central",
        "total_sales": 15485.0,
        "monthly_breakdown": {
            "Jan": 1094.0,
            "Feb": 677.0,
            "Mar": 1997.0,
            "Apr": 1974.0,
            "May": 1169.0,
            "Jun": 1706.0,
            "Jul": 1085.0,
            "Aug": 1703.0,
            "Sep": 630.0,
            "Oct": 1343.0,
            "Nov": 728.0,
            "Dec": 1379.0
        },
        "categories": [
            "HOM",
            "TOY",
            "AUT"
        ]
    },
    {
        "name": "Suzanne Rowe",
        "region": "North",
        "total_sales": 15026.0,
        "monthly_breakdown": {
            "Jan": 1761.0,
            "Feb": 1096.0,
            "Mar": 1127.0,
            "Apr": 969.0,
            "May": 797.0,
            "Jun": 1153.0,
            "Jul": 1443.0,
            "Aug": 607.0,
            "Sep": 1883.0,
            "Oct": 1471.0,
            "Nov": 1443.0,
            "Dec": 1276.0
        },
        "categories": [
            "SPR",
            "HOM"
        ]
    },
    {
        "name": "Stephanie Parker",
        "region": "Central",
        "total_sales": 13024.0,
        "monthly_breakdown": {
            "Jan": 654.0,
            "Feb": 715.0,
            "Mar": 1199.0,
            "Apr": 1683.0,
            "May": 878.0,
            "Jun": 1286.0,
            "Jul": 1923.0,
            "Aug": 1114.0,
            "Sep": 941.0,
            "Oct": 717.0,
            "Nov": 702.0,
            "Dec": 1212.0
        },
        "categories": [
            "TOY",
            "BKS",
            "ELE",
            "AUT",
            "FUR"
        ]
    },
    {
        "name": "Austin Jenkins",
        "region": "East",
        "total_sales": 15212.0,
        "monthly_breakdown": {
            "Jan": 922.0,
            "Feb": 1353.0,
            "Mar": 1364.0,
            "Apr": 1908.0,
            "May": 1121.0,
            "Jun": 1246.0,
            "Jul": 667.0,
            "Aug": 1798.0,
            "Sep": 1486.0,
            "Oct": 799.0,
            "Nov": 555.0,
            "Dec": 1993.0
        },
        "categories": [
            "ELE",
            "AUT",
            "CLT",
            "TOY",
            "BKS"
        ]
    },
    {
        "name": "Brittany Davis MD",
        "region": "North",
        "total_sales": 15595.0,
        "monthly_breakdown": {
            "Jan": 1377.0,
            "Feb": 1193.0,
            "Mar": 960.0,
            "Apr": 1789.0,
            "May": 930.0,
            "Jun": 958.0,
            "Jul": 1681.0,
            "Aug": 1033.0,
            "Sep": 719.0,
            "Oct": 1265.0,
            "Nov": 1959.0,
            "Dec": 1731.0
        },
        "categories": [
            "ELE",
            "SPR",
            "CLT",
            "TOY"
        ]
    },
    {
        "name": "Gary Gutierrez",
        "region": "East",
        "total_sales": 16264.0,
        "monthly_breakdown": {
            "Jan": 1785.0,
            "Feb": 1804.0,
            "Mar": 1683.0,
            "Apr": 1889.0,
            "May": 1889.0,
            "Jun": 1236.0,
            "Jul": 1454.0,
            "Aug": 986.0,
            "Sep": 1389.0,
            "Oct": 1009.0,
            "Nov": 607.0,
            "Dec": 533.0
        },
        "categories": [
            "ELE",
            "SPR",
            "HOM",
            "AUT"
        ]
    },
    {
        "name": "Greg Reid",
        "region": "East",
        "total_sales": 15713.0,
        "monthly_breakdown": {
            "Jan": 1942.0,
            "Feb": 1236.0,
            "Mar": 1709.0,
            "Apr": 1109.0,
            "May": 783.0,
            "Jun": 940.0,
            "Jul": 1888.0,
            "Aug": 745.0,
            "Sep": 1028.0,
            "Oct": 1541.0,
            "Nov": 1840.0,
            "Dec": 952.0
        },
        "categories": [
            "AUT",
            "SPR",
            "ELE"
        ]
    },
    {
        "name": "Stephen Smith",
        "region": "North",
        "total_sales": 14407.0,
        "monthly_breakdown": {
            "Jan": 1422.0,
            "Feb": 1844.0,
            "Mar": 684.0,
            "Apr": 1317.0,
            "May": 552.0,
            "Jun": 1966.0,
            "Jul": 1557.0,
            "Aug": 739.0,
            "Sep": 1566.0,
            "Oct": 1313.0,
            "Nov": 593.0,
            "Dec": 854.0
        },
        "categories": [
            "AUT"
        ]
    },
    {
        "name": "Jacob Baker",
        "region": "Central",
        "total_sales": 18790.0,
        "monthly_breakdown": {
            "Jan": 1867.0,
            "Feb": 648.0,
            "Mar": 1119.0,
            "Apr": 1953.0,
            "May": 1527.0,
            "Jun": 1981.0,
            "Jul": 1915.0,
            "Aug": 1324.0,
            "Sep": 1894.0,
            "Oct": 1392.0,
            "Nov": 1227.0,
            "Dec": 1943.0
        },
        "categories": [
            "HOM",
            "FUR",
            "AUT",
            "ELE",
            "CLT"
        ]
    },
    {
        "name": "Andrew Edwards",
        "region": "West",
        "total_sales": 15998.0,
        "monthly_breakdown": {
            "Jan": 1700.0,
            "Feb": 1524.0,
            "Mar": 1343.0,
            "Apr": 854.0,
            "May": 870.0,
            "Jun": 1283.0,
            "Jul": 1701.0,
            "Aug": 1315.0,
            "Sep": 1040.0,
            "Oct": 1238.0,
            "Nov": 1774.0,
            "Dec": 1356.0
        },
        "categories": [
            "HOM",
            "CLT"
        ]
    },
    {
        "name": "Tracey Torres",
        "region": "East",
        "total_sales": 17496.0,
        "monthly_breakdown": {
            "Jan": 1948.0,
            "Feb": 1576.0,
            "Mar": 601.0,
            "Apr": 1672.0,
            "May": 598.0,
            "Jun": 1731.0,
            "Jul": 1493.0,
            "Aug": 1942.0,
            "Sep": 1152.0,
            "Oct": 1831.0,
            "Nov": 1330.0,
            "Dec": 1622.0
        },
        "categories": [
            "SPR",
            "ELE"
        ]
    },
    {
        "name": "Caroline Miller",
        "region": "East",
        "total_sales": 13733.0,
        "monthly_breakdown": {
            "Jan": 945.0,
            "Feb": 1467.0,
            "Mar": 542.0,
            "Apr": 1624.0,
            "May": 797.0,
            "Jun": 1187.0,
            "Jul": 1141.0,
            "Aug": 1175.0,
            "Sep": 1327.0,
            "Oct": 1919.0,
            "Nov": 994.0,
            "Dec": 615.0
        },
        "categories": [
            "ELE",
            "FUR",
            "SPR",
            "HOM",
            "AUT"
        ]
    },
    {
        "name": "Ronald Ramirez",
        "region": "West",
        "total_sales": 11289.0,
        "monthly_breakdown": {
            "Jan": 799.0,
            "Feb": 722.0,
            "Mar": 767.0,
            "Apr": 1032.0,
            "May": 753.0,
            "Jun": 717.0,
            "Jul": 1899.0,
            "Aug": 544.0,
            "Sep": 851.0,
            "Oct": 680.0,
            "Nov": 1592.0,
            "Dec": 933.0
        },
        "categories": [
            "TOY",
            "FUR",
            "CLT",
            "AUT"
        ]
    },
    {
        "name": "Lee Padilla",
        "region": "East",
        "total_sales": 14693.0,
        "monthly_breakdown": {
            "Jan": 1027.0,
            "Feb": 1246.0,
            "Mar": 1087.0,
            "Apr": 1513.0,
            "May": 1655.0,
            "Jun": 563.0,
            "Jul": 1910.0,
            "Aug": 1029.0,
            "Sep": 691.0,
            "Oct": 540.0,
            "Nov": 1630.0,
            "Dec": 1802.0
        },
        "categories": [
            "CLT",
            "BKS"
        ]
    },
    {
        "name": "Richard Carter",
        "region": "North",
        "total_sales": 14515.0,
        "monthly_breakdown": {
            "Jan": 1676.0,
            "Feb": 1770.0,
            "Mar": 569.0,
            "Apr": 1445.0,
            "May": 875.0,
            "Jun": 1311.0,
            "Jul": 840.0,
            "Aug": 1532.0,
            "Sep": 925.0,
            "Oct": 1373.0,
            "Nov": 649.0,
            "Dec": 1550.0
        },
        "categories": [
            "TOY",
            "SPR",
            "HOM",
            "AUT"
        ]
    },
    {
        "name": "Scott Cruz",
        "region": "North",
        "total_sales": 15959.0,
        "monthly_breakdown": {
            "Jan": 1098.0,
            "Feb": 1887.0,
            "Mar": 886.0,
            "Apr": 1815.0,
            "May": 1092.0,
            "Jun": 739.0,
            "Jul": 675.0,
            "Aug": 1941.0,
            "Sep": 1710.0,
            "Oct": 1701.0,
            "Nov": 1706.0,
            "Dec": 709.0
        },
        "categories": [
            "HOM",
            "CLT",
            "AUT",
            "ELE"
        ]
    },
    {
        "name": "Kenneth Martin",
        "region": "North",
        "total_sales": 16402.0,
        "monthly_breakdown": {
            "Jan": 956.0,
            "Feb": 1192.0,
            "Mar": 1237.0,
            "Apr": 1686.0,
            "May": 1169.0,
            "Jun": 1807.0,
            "Jul": 971.0,
            "Aug": 1640.0,
            "Sep": 1305.0,
            "Oct": 1252.0,
            "Nov": 1370.0,
            "Dec": 1817.0
        },
        "categories": [
            "SPR",
            "FUR",
            "HOM",
            "TOY",
            "AUT"
        ]
    },
    {
        "name": "Karina Copeland",
        "region": "East",
        "total_sales": 15454.0,
        "monthly_breakdown": {
            "Jan": 1541.0,
            "Feb": 1274.0,
            "Mar": 858.0,
            "Apr": 912.0,
            "May": 1110.0,
            "Jun": 1918.0,
            "Jul": 842.0,
            "Aug": 1074.0,
            "Sep": 765.0,
            "Oct": 1723.0,
            "Nov": 1948.0,
            "Dec": 1489.0
        },
        "categories": [
            "SPR"
        ]
    },
    {
        "name": "Gabriel Combs MD",
        "region": "South",
        "total_sales": 13360.0,
        "monthly_breakdown": {
            "Jan": 1285.0,
            "Feb": 992.0,
            "Mar": 589.0,
            "Apr": 915.0,
            "May": 1285.0,
            "Jun": 1686.0,
            "Jul": 1931.0,
            "Aug": 904.0,
            "Sep": 816.0,
            "Oct": 1077.0,
            "Nov": 1163.0,
            "Dec": 717.0
        },
        "categories": [
            "SPR",
            "BKS",
            "CLT"
        ]
    },
    {
        "name": "Megan Horton",
        "region": "West",
        "total_sales": 17781.0,
        "monthly_breakdown": {
            "Jan": 1169.0,
            "Feb": 1404.0,
            "Mar": 1622.0,
            "Apr": 1753.0,
            "May": 1241.0,
            "Jun": 603.0,
            "Jul": 795.0,
            "Aug": 1819.0,
            "Sep": 1992.0,
            "Oct": 1956.0,
            "Nov": 1656.0,
            "Dec": 1771.0
        },
        "categories": [
            "ELE",
            "SPR",
            "TOY",
            "HOM",
            "BKS"
        ]
    },
    {
        "name": "Susan Tucker",
        "region": "West",
        "total_sales": 12861.0,
        "monthly_breakdown": {
            "Jan": 1611.0,
            "Feb": 818.0,
            "Mar": 601.0,
            "Apr": 836.0,
            "May": 954.0,
            "Jun": 1186.0,
            "Jul": 1119.0,
            "Aug": 1605.0,
            "Sep": 1012.0,
            "Oct": 1612.0,
            "Nov": 690.0,
            "Dec": 817.0
        },
        "categories": [
            "HOM"
        ]
    },
    {
        "name": "Bobby Cameron",
        "region": "South",
        "total_sales": 15317.0,
        "monthly_breakdown": {
            "Jan": 809.0,
            "Feb": 1880.0,
            "Mar": 1753.0,
            "Apr": 1896.0,
            "May": 777.0,
            "Jun": 609.0,
            "Jul": 1564.0,
            "Aug": 1507.0,
            "Sep": 857.0,
            "Oct": 1001.0,
            "Nov": 999.0,
            "Dec": 1665.0
        },
        "categories": [
            "TOY"
        ]
    },
    {
        "name": "Zachary Rice",
        "region": "Central",
        "total_sales": 13108.0,
        "monthly_breakdown": {
            "Jan": 1710.0,
            "Feb": 603.0,
            "Mar": 633.0,
            "Apr": 1638.0,
            "May": 1846.0,
            "Jun": 1828.0,
            "Jul": 655.0,
            "Aug": 746.0,
            "Sep": 667.0,
            "Oct": 813.0,
            "Nov": 658.0,
            "Dec": 1311.0
        },
        "categories": [
            "SPR",
            "CLT",
            "AUT"
        ]
    },
    {
        "name": "Russell Johnson",
        "region": "North",
        "total_sales": 15670.0,
        "monthly_breakdown": {
            "Jan": 1950.0,
            "Feb": 1156.0,
            "Mar": 1391.0,
            "Apr": 763.0,
            "May": 1364.0,
            "Jun": 1333.0,
            "Jul": 1781.0,
            "Aug": 1623.0,
            "Sep": 523.0,
            "Oct": 1833.0,
            "Nov": 1440.0,
            "Dec": 513.0
        },
        "categories": [
            "FUR",
            "SPR",
            "AUT",
            "TOY",
            "CLT"
        ]
    },
    {
        "name": "Tara Murphy",
        "region": "East",
        "total_sales": 14243.0,
        "monthly_breakdown": {
            "Jan": 1440.0,
            "Feb": 1595.0,
            "Mar": 1429.0,
            "Apr": 1003.0,
            "May": 1226.0,
            "Jun": 1776.0,
            "Jul": 829.0,
            "Aug": 625.0,
            "Sep": 515.0,
            "Oct": 1289.0,
            "Nov": 1925.0,
            "Dec": 591.0
        },
        "categories": [
            "FUR",
            "HOM",
            "TOY",
            "BKS"
        ]
    },
    {
        "name": "Lauren Blackwell",
        "region": "Central",
        "total_sales": 18442.0,
        "monthly_breakdown": {
            "Jan": 533.0,
            "Feb": 1532.0,
            "Mar": 1784.0,
            "Apr": 1670.0,
            "May": 1761.0,
            "Jun": 1917.0,
            "Jul": 1843.0,
            "Aug": 1688.0,
            "Sep": 1702.0,
            "Oct": 1063.0,
            "Nov": 1469.0,
            "Dec": 1480.0
        },
        "categories": [
            "TOY"
        ]
    },
    {
        "name": "Kyle Juarez",
        "region": "Central",
        "total_sales": 15814.0,
        "monthly_breakdown": {
            "Jan": 1740.0,
            "Feb": 1467.0,
            "Mar": 1404.0,
            "Apr": 1234.0,
            "May": 519.0,
            "Jun": 1572.0,
            "Jul": 1210.0,
            "Aug": 664.0,
            "Sep": 1930.0,
            "Oct": 792.0,
            "Nov": 1931.0,
            "Dec": 1351.0
        },
        "categories": [
            "TOY"
        ]
    },
    {
        "name": "Alicia Moss",
        "region": "West",
        "total_sales": 14385.0,
        "monthly_breakdown": {
            "Jan": 1429.0,
            "Feb": 630.0,
            "Mar": 1154.0,
            "Apr": 1697.0,
            "May": 1116.0,
            "Jun": 1614.0,
            "Jul": 653.0,
            "Aug": 1717.0,
            "Sep": 662.0,
            "Oct": 943.0,
            "Nov": 1385.0,
            "Dec": 1385.0
        },
        "categories": [
            "AUT",
            "SPR"
        ]
    },
    {
        "name": "Bradley Delgado",
        "region": "South",
        "total_sales": 18509.0,
        "monthly_breakdown": {
            "Jan": 1485.0,
            "Feb": 908.0,
            "Mar": 1482.0,
            "Apr": 1746.0,
            "May": 1464.0,
            "Jun": 1302.0,
            "Jul": 1543.0,
            "Aug": 1491.0,
            "Sep": 1832.0,
            "Oct": 1503.0,
            "Nov": 1878.0,
            "Dec": 1875.0
        },
        "categories": [
            "HOM",
            "CLT",
            "AUT"
        ]
    },
    {
        "name": "Rachael Brewer",
        "region": "Central",
        "total_sales": 15817.0,
        "monthly_breakdown": {
            "Jan": 918.0,
            "Feb": 1756.0,
            "Mar": 1622.0,
            "Apr": 1915.0,
            "May": 1964.0,
            "Jun": 1266.0,
            "Jul": 974.0,
            "Aug": 824.0,
            "Sep": 1783.0,
            "Oct": 1049.0,
            "Nov": 840.0,
            "Dec": 906.0
        },
        "categories": [
            "SPR",
            "AUT",
            "CLT",
            "BKS"
        ]
    },
    {
        "name": "Edward Vaughn",
        "region": "West",
        "total_sales": 18148.0,
        "monthly_breakdown": {
            "Jan": 1814.0,
            "Feb": 1695.0,
            "Mar": 1779.0,
            "Apr": 1988.0,
            "May": 889.0,
            "Jun": 758.0,
            "Jul": 1523.0,
            "Aug": 1730.0,
            "Sep": 996.0,
            "Oct": 1413.0,
            "Nov": 1589.0,
            "Dec": 1974.0
        },
        "categories": [
            "HOM"
        ]
    },
    {
        "name": "Eric Jordan",
        "region": "Central",
        "total_sales": 16960.0,
        "monthly_breakdown": {
            "Jan": 1152.0,
            "Feb": 1832.0,
            "Mar": 1820.0,
            "Apr": 1136.0,
            "May": 1338.0,
            "Jun": 1396.0,
            "Jul": 1709.0,
            "Aug": 1647.0,
            "Sep": 819.0,
            "Oct": 1436.0,
            "Nov": 875.0,
            "Dec": 1800.0
        },
        "categories": [
            "FUR"
        ]
    },
    {
        "name": "Laura Wilson",
        "region": "South",
        "total_sales": 14173.0,
        "monthly_breakdown": {
            "Jan": 537.0,
            "Feb": 1624.0,
            "Mar": 1726.0,
            "Apr": 818.0,
            "May": 1219.0,
            "Jun": 695.0,
            "Jul": 1953.0,
            "Aug": 561.0,
            "Sep": 1539.0,
            "Oct": 1513.0,
            "Nov": 629.0,
            "Dec": 1359.0
        },
        "categories": [
            "ELE",
            "FUR",
            "CLT",
            "TOY",
            "AUT"
        ]
    },
    {
        "name": "Amanda Compton",
        "region": "East",
        "total_sales": 15689.0,
        "monthly_breakdown": {
            "Jan": 1505.0,
            "Feb": 1831.0,
            "Mar": 833.0,
            "Apr": 663.0,
            "May": 1690.0,
            "Jun": 1568.0,
            "Jul": 504.0,
            "Aug": 1266.0,
            "Sep": 1424.0,
            "Oct": 1856.0,
            "Nov": 1566.0,
            "Dec": 983.0
        },
        "categories": [
            "FUR",
            "TOY",
            "BKS",
            "SPR",
            "HOM"
        ]
    },
    {
        "name": "Mrs. April Castillo",
        "region": "South",
        "total_sales": 12353.0,
        "monthly_breakdown": {
            "Jan": 1086.0,
            "Feb": 1115.0,
            "Mar": 1436.0,
            "Apr": 1027.0,
            "May": 652.0,
            "Jun": 1208.0,
            "Jul": 1621.0,
            "Aug": 569.0,
            "Sep": 761.0,
            "Oct": 904.0,
            "Nov": 924.0,
            "Dec": 1050.0
        },
        "categories": [
            "AUT",
            "CLT"
        ]
    },
    {
        "name": "Rachel Baker",
        "region": "West",
        "total_sales": 15978.0,
        "monthly_breakdown": {
            "Jan": 1694.0,
            "Feb": 843.0,
            "Mar": 1002.0,
            "Apr": 1194.0,
            "May": 1336.0,
            "Jun": 1544.0,
            "Jul": 1275.0,
            "Aug": 1849.0,
            "Sep": 1020.0,
            "Oct": 1193.0,
            "Nov": 1847.0,
            "Dec": 1181.0
        },
        "categories": [
            "FUR",
            "ELE",
            "SPR",
            "BKS",
            "AUT"
        ]
    },
    {
        "name": "Glenda Green",
        "region": "South",
        "total_sales": 15808.0,
        "monthly_breakdown": {
            "Jan": 1078.0,
            "Feb": 1124.0,
            "Mar": 1713.0,
            "Apr": 1040.0,
            "May": 752.0,
            "Jun": 1712.0,
            "Jul": 1416.0,
            "Aug": 1642.0,
            "Sep": 1051.0,
            "Oct": 943.0,
            "Nov": 1640.0,
            "Dec": 1697.0
        },
        "categories": [
            "TOY",
            "HOM"
        ]
    },
    {
        "name": "Nicholas Juarez",
        "region": "North",
        "total_sales": 12356.0,
        "monthly_breakdown": {
            "Jan": 1051.0,
            "Feb": 558.0,
            "Mar": 1607.0,
            "Apr": 1880.0,
            "May": 852.0,
            "Jun": 546.0,
            "Jul": 685.0,
            "Aug": 706.0,
            "Sep": 1222.0,
            "Oct": 515.0,
            "Nov": 1404.0,
            "Dec": 1330.0
        },
        "categories": [
            "AUT"
        ]
    },
    {
        "name": "Allison Ramos",
        "region": "Central",
        "total_sales": 14428.0,
        "monthly_breakdown": {
            "Jan": 1291.0,
            "Feb": 957.0,
            "Mar": 1130.0,
            "Apr": 1883.0,
            "May": 1610.0,
            "Jun": 1566.0,
            "Jul": 844.0,
            "Aug": 652.0,
            "Sep": 824.0,
            "Oct": 1151.0,
            "Nov": 1131.0,
            "Dec": 1389.0
        },
        "categories": [
            "TOY"
        ]
    },
    {
        "name": "Christopher Smith",
        "region": "North",
        "total_sales": 15365.0,
        "monthly_breakdown": {
            "Jan": 1161.0,
            "Feb": 1142.0,
            "Mar": 849.0,
            "Apr": 690.0,
            "May": 1013.0,
            "Jun": 1613.0,
            "Jul": 1859.0,
            "Aug": 1192.0,
            "Sep": 1460.0,
            "Oct": 1988.0,
            "Nov": 1214.0,
            "Dec": 1184.0
        },
        "categories": [
            "CLT",
            "FUR",
            "TOY",
            "BKS",
            "ELE"
        ]
    },
    {
        "name": "Regina Fuller",
        "region": "South",
        "total_sales": 14682.0,
        "monthly_breakdown": {
            "Jan": 1533.0,
            "Feb": 1483.0,
            "Mar": 550.0,
            "Apr": 1625.0,
            "May": 1719.0,
            "Jun": 1210.0,
            "Jul": 1309.0,
            "Aug": 1424.0,
            "Sep": 884.0,
            "Oct": 555.0,
            "Nov": 645.0,
            "Dec": 1745.0
        },
        "categories": [
            "HOM"
        ]
    },
    {
        "name": "Francis Rice",
        "region": "Central",
        "total_sales": 15913.0,
        "monthly_breakdown": {
            "Jan": 710.0,
            "Feb": 1507.0,
            "Mar": 740.0,
            "Apr": 1743.0,
            "May": 1483.0,
            "Jun": 1951.0,
            "Jul": 816.0,
            "Aug": 668.0,
            "Sep": 1837.0,
            "Oct": 1793.0,
            "Nov": 1551.0,
            "Dec": 1114.0
        },
        "categories": [
            "AUT",
            "BKS",
            "CLT"
        ]
    },
    {
        "name": "Michael Morrow",
        "region": "Central",
        "total_sales": 13541.0,
        "monthly_breakdown": {
            "Jan": 526.0,
            "Feb": 794.0,
            "Mar": 1332.0,
            "Apr": 1362.0,
            "May": 1980.0,
            "Jun": 1291.0,
            "Jul": 1549.0,
            "Aug": 700.0,
            "Sep": 691.0,
            "Oct": 1047.0,
            "Nov": 1430.0,
            "Dec": 839.0
        },
        "categories": [
            "BKS"
        ]
    },
    {
        "name": "Bianca Cunningham",
        "region": "West",
        "total_sales": 12778.0,
        "monthly_breakdown": {
            "Jan": 877.0,
            "Feb": 576.0,
            "Mar": 740.0,
            "Apr": 1137.0,
            "May": 576.0,
            "Jun": 1555.0,
            "Jul": 1378.0,
            "Aug": 1094.0,
            "Sep": 1117.0,
            "Oct": 815.0,
            "Nov": 1125.0,
            "Dec": 1788.0
        },
        "categories": [
            "TOY",
            "SPR",
            "AUT"
        ]
    },
    {
        "name": "Vanessa Lewis",
        "region": "Central",
        "total_sales": 15974.0,
        "monthly_breakdown": {
            "Jan": 673.0,
            "Feb": 1065.0,
            "Mar": 1990.0,
            "Apr": 678.0,
            "May": 793.0,
            "Jun": 1778.0,
            "Jul": 1488.0,
            "Aug": 1626.0,
            "Sep": 1707.0,
            "Oct": 1590.0,
            "Nov": 1238.0,
            "Dec": 1348.0
        },
        "categories": [
            "BKS",
            "CLT",
            "HOM",
            "TOY",
            "AUT"
        ]
    },
    {
        "name": "Clifford Kennedy",
        "region": "East",
        "total_sales": 13461.0,
        "monthly_breakdown": {
            "Jan": 869.0,
            "Feb": 1035.0,
            "Mar": 668.0,
            "Apr": 1689.0,
            "May": 560.0,
            "Jun": 583.0,
            "Jul": 1363.0,
            "Aug": 862.0,
            "Sep": 1388.0,
            "Oct": 1511.0,
            "Nov": 1617.0,
            "Dec": 1316.0
        },
        "categories": [
            "TOY",
            "ELE",
            "CLT",
            "FUR"
        ]
    },
    {
        "name": "Chelsey Ward",
        "region": "East",
        "total_sales": 12561.0,
        "monthly_breakdown": {
            "Jan": 872.0,
            "Feb": 1214.0,
            "Mar": 1452.0,
            "Apr": 697.0,
            "May": 1383.0,
            "Jun": 1028.0,
            "Jul": 1188.0,
            "Aug": 1330.0,
            "Sep": 833.0,
            "Oct": 912.0,
            "Nov": 1046.0,
            "Dec": 606.0
        },
        "categories": [
            "SPR",
            "HOM",
            "ELE",
            "BKS",
            "AUT"
        ]
    },
    {
        "name": "Lori Ray",
        "region": "Central",
        "total_sales": 14103.0,
        "monthly_breakdown": {
            "Jan": 915.0,
            "Feb": 1324.0,
            "Mar": 749.0,
            "Apr": 1329.0,
            "May": 1533.0,
            "Jun": 815.0,
            "Jul": 1083.0,
            "Aug": 1201.0,
            "Sep": 1543.0,
            "Oct": 1037.0,
            "Nov": 1575.0,
            "Dec": 999.0
        },
        "categories": [
            "BKS",
            "AUT"
        ]
    },
    {
        "name": "Joseph Roberts",
        "region": "Central",
        "total_sales": 14637.0,
        "monthly_breakdown": {
            "Jan": 501.0,
            "Feb": 1856.0,
            "Mar": 1773.0,
            "Apr": 1080.0,
            "May": 667.0,
            "Jun": 1196.0,
            "Jul": 1666.0,
            "Aug": 863.0,
            "Sep": 1291.0,
            "Oct": 823.0,
            "Nov": 1440.0,
            "Dec": 1481.0
        },
        "categories": [
            "HOM",
            "SPR"
        ]
    },
    {
        "name": "Pamela Valdez",
        "region": "East",
        "total_sales": 16685.0,
        "monthly_breakdown": {
            "Jan": 1799.0,
            "Feb": 544.0,
            "Mar": 1393.0,
            "Apr": 1476.0,
            "May": 654.0,
            "Jun": 1590.0,
            "Jul": 1493.0,
            "Aug": 704.0,
            "Sep": 1848.0,
            "Oct": 1853.0,
            "Nov": 1818.0,
            "Dec": 1513.0
        },
        "categories": [
            "FUR"
        ]
    },
    {
        "name": "Stanley King",
        "region": "West",
        "total_sales": 15074.0,
        "monthly_breakdown": {
            "Jan": 1078.0,
            "Feb": 927.0,
            "Mar": 748.0,
            "Apr": 1360.0,
            "May": 1384.0,
            "Jun": 1340.0,
            "Jul": 1598.0,
            "Aug": 1617.0,
            "Sep": 1525.0,
            "Oct": 1700.0,
            "Nov": 802.0,
            "Dec": 995.0
        },
        "categories": [
            "ELE",
            "HOM",
            "FUR",
            "BKS"
        ]
    },
    {
        "name": "Kristopher Howard",
        "region": "West",
        "total_sales": 14744.0,
        "monthly_breakdown": {
            "Jan": 1589.0,
            "Feb": 890.0,
            "Mar": 980.0,
            "Apr": 563.0,
            "May": 753.0,
            "Jun": 1893.0,
            "Jul": 1505.0,
            "Aug": 1732.0,
            "Sep": 1451.0,
            "Oct": 1301.0,
            "Nov": 1109.0,
            "Dec": 978.0
        },
        "categories": [
            "ELE",
            "BKS"
        ]
    },
    {
        "name": "Philip Sanders",
        "region": "North",
        "total_sales": 15749.0,
        "monthly_breakdown": {
            "Jan": 1834.0,
            "Feb": 1446.0,
            "Mar": 1624.0,
            "Apr": 1871.0,
            "May": 1457.0,
            "Jun": 931.0,
            "Jul": 1884.0,
            "Aug": 565.0,
            "Sep": 1071.0,
            "Oct": 846.0,
            "Nov": 608.0,
            "Dec": 1612.0
        },
        "categories": [
            "ELE",
            "BKS",
            "SPR"
        ]
    },
    {
        "name": "Carolyn Sherman",
        "region": "South",
        "total_sales": 14137.0,
        "monthly_breakdown": {
            "Jan": 773.0,
            "Feb": 1348.0,
            "Mar": 1170.0,
            "Apr": 1214.0,
            "May": 1026.0,
            "Jun": 1062.0,
            "Jul": 748.0,
            "Aug": 1200.0,
            "Sep": 1250.0,
            "Oct": 1810.0,
            "Nov": 1994.0,
            "Dec": 542.0
        },
        "categories": [
            "FUR",
            "SPR",
            "CLT",
            "ELE",
            "BKS"
        ]
    },
    {
        "name": "Thomas Chen",
        "region": "South",
        "total_sales": 19361.0,
        "monthly_breakdown": {
            "Jan": 1986.0,
            "Feb": 1958.0,
            "Mar": 1514.0,
            "Apr": 890.0,
            "May": 1583.0,
            "Jun": 1433.0,
            "Jul": 1840.0,
            "Aug": 1617.0,
            "Sep": 1973.0,
            "Oct": 1525.0,
            "Nov": 1098.0,
            "Dec": 1944.0
        },
        "categories": [
            "ELE",
            "HOM"
        ]
    },
    {
        "name": "Wanda Harrison",
        "region": "North",
        "total_sales": 13431.0,
        "monthly_breakdown": {
            "Jan": 1019.0,
            "Feb": 772.0,
            "Mar": 672.0,
            "Apr": 844.0,
            "May": 963.0,
            "Jun": 1923.0,
            "Jul": 807.0,
            "Aug": 1885.0,
            "Sep": 849.0,
            "Oct": 1129.0,
            "Nov": 1455.0,
            "Dec": 1113.0
        },
        "categories": [
            "TOY",
            "CLT",
            "BKS"
        ]
    },
    {
        "name": "Christy Boyd",
        "region": "East",
        "total_sales": 15300.0,
        "monthly_breakdown": {
            "Jan": 1596.0,
            "Feb": 1189.0,
            "Mar": 1266.0,
            "Apr": 1368.0,
            "May": 1566.0,
            "Jun": 1279.0,
            "Jul": 756.0,
            "Aug": 1993.0,
            "Sep": 1025.0,
            "Oct": 1023.0,
            "Nov": 1068.0,
            "Dec": 1171.0
        },
        "categories": [
            "BKS",
            "SPR",
            "ELE",
            "TOY",
            "AUT"
        ]
    },
    {
        "name": "John Stewart",
        "region": "North",
        "total_sales": 16975.0,
        "monthly_breakdown": {
            "Jan": 1703.0,
            "Feb": 1177.0,
            "Mar": 888.0,
            "Apr": 1401.0,
            "May": 1880.0,
            "Jun": 1646.0,
            "Jul": 1487.0,
            "Aug": 1265.0,
            "Sep": 1295.0,
            "Oct": 1868.0,
            "Nov": 999.0,
            "Dec": 1366.0
        },
        "categories": [
            "HOM",
            "ELE",
            "FUR"
        ]
    },
    {
        "name": "Amanda Cunningham",
        "region": "Central",
        "total_sales": 14914.0,
        "monthly_breakdown": {
            "Jan": 1900.0,
            "Feb": 1327.0,
            "Mar": 987.0,
            "Apr": 1974.0,
            "May": 844.0,
            "Jun": 1699.0,
            "Jul": 573.0,
            "Aug": 800.0,
            "Sep": 1128.0,
            "Oct": 1314.0,
            "Nov": 1694.0,
            "Dec": 674.0
        },
        "categories": [
            "AUT",
            "HOM",
            "BKS",
            "FUR",
            "ELE"
        ]
    },
    {
        "name": "Donna Dillon",
        "region": "West",
        "total_sales": 16955.0,
        "monthly_breakdown": {
            "Jan": 1780.0,
            "Feb": 1578.0,
            "Mar": 1978.0,
            "Apr": 1015.0,
            "May": 895.0,
            "Jun": 988.0,
            "Jul": 581.0,
            "Aug": 1772.0,
            "Sep": 1423.0,
            "Oct": 1497.0,
            "Nov": 1577.0,
            "Dec": 1871.0
        },
        "categories": [
            "SPR",
            "BKS",
            "AUT",
            "FUR"
        ]
    },
    {
        "name": "Chad House",
        "region": "East",
        "total_sales": 13378.0,
        "monthly_breakdown": {
            "Jan": 1018.0,
            "Feb": 1779.0,
            "Mar": 801.0,
            "Apr": 657.0,
            "May": 1839.0,
            "Jun": 1561.0,
            "Jul": 1211.0,
            "Aug": 785.0,
            "Sep": 610.0,
            "Oct": 735.0,
            "Nov": 1287.0,
            "Dec": 1095.0
        },
        "categories": [
            "SPR",
            "AUT",
            "TOY",
            "CLT"
        ]
    },
    {
        "name": "Jennifer Smith",
        "region": "West",
        "total_sales": 15856.0,
        "monthly_breakdown": {
            "Jan": 1244.0,
            "Feb": 1653.0,
            "Mar": 1462.0,
            "Apr": 1437.0,
            "May": 1680.0,
            "Jun": 1585.0,
            "Jul": 1344.0,
            "Aug": 961.0,
            "Sep": 1360.0,
            "Oct": 916.0,
            "Nov": 830.0,
            "Dec": 1384.0
        },
        "categories": [
            "HOM"
        ]
    },
    {
        "name": "Theresa Levy",
        "region": "Central",
        "total_sales": 15228.0,
        "monthly_breakdown": {
            "Jan": 1107.0,
            "Feb": 1631.0,
            "Mar": 670.0,
            "Apr": 925.0,
            "May": 1119.0,
            "Jun": 1036.0,
            "Jul": 1947.0,
            "Aug": 1784.0,
            "Sep": 1008.0,
            "Oct": 1890.0,
            "Nov": 1177.0,
            "Dec": 934.0
        },
        "categories": [
            "HOM",
            "FUR"
        ]
    },
    {
        "name": "Dr. Charles Cook MD",
        "region": "East",
        "total_sales": 13014.0,
        "monthly_breakdown": {
            "Jan": 1179.0,
            "Feb": 1301.0,
            "Mar": 1135.0,
            "Apr": 1883.0,
            "May": 1348.0,
            "Jun": 514.0,
            "Jul": 654.0,
            "Aug": 1035.0,
            "Sep": 973.0,
            "Oct": 668.0,
            "Nov": 1516.0,
            "Dec": 808.0
        },
        "categories": [
            "SPR",
            "HOM",
            "TOY",
            "FUR",
            "BKS"
        ]
    },
    {
        "name": "Jenny Jacobs",
        "region": "East",
        "total_sales": 15519.0,
        "monthly_breakdown": {
            "Jan": 1789.0,
            "Feb": 909.0,
            "Mar": 1088.0,
            "Apr": 1363.0,
            "May": 1872.0,
            "Jun": 661.0,
            "Jul": 1470.0,
            "Aug": 857.0,
            "Sep": 1646.0,
            "Oct": 1828.0,
            "Nov": 902.0,
            "Dec": 1134.0
        },
        "categories": [
            "BKS"
        ]
    },
    {
        "name": "Victoria Reynolds",
        "region": "East",
        "total_sales": 16451.0,
        "monthly_breakdown": {
            "Jan": 541.0,
            "Feb": 1087.0,
            "Mar": 1665.0,
            "Apr": 1573.0,
            "May": 1806.0,
            "Jun": 1425.0,
            "Jul": 933.0,
            "Aug": 1399.0,
            "Sep": 1507.0,
            "Oct": 1166.0,
            "Nov": 1774.0,
            "Dec": 1575.0
        },
        "categories": [
            "AUT",
            "BKS",
            "ELE"
        ]
    },
    {
        "name": "Mark Harris",
        "region": "Central",
        "total_sales": 12922.0,
        "monthly_breakdown": {
            "Jan": 1746.0,
            "Feb": 690.0,
            "Mar": 708.0,
            "Apr": 1265.0,
            "May": 543.0,
            "Jun": 1020.0,
            "Jul": 905.0,
            "Aug": 1289.0,
            "Sep": 587.0,
            "Oct": 1724.0,
            "Nov": 1163.0,
            "Dec": 1282.0
        },
        "categories": [
            "BKS",
            "HOM"
        ]
    },
    {
        "name": "Melissa Williams",
        "region": "West",
        "total_sales": 14268.0,
        "monthly_breakdown": {
            "Jan": 1946.0,
            "Feb": 1856.0,
            "Mar": 1446.0,
            "Apr": 1479.0,
            "May": 807.0,
            "Jun": 1511.0,
            "Jul": 1005.0,
            "Aug": 592.0,
            "Sep": 1317.0,
            "Oct": 1208.0,
            "Nov": 500.0,
            "Dec": 601.0
        },
        "categories": [
            "HOM",
            "AUT",
            "FUR",
            "SPR"
        ]
    },
    {
        "name": "Jennifer Costa",
        "region": "East",
        "total_sales": 12809.0,
        "monthly_breakdown": {
            "Jan": 520.0,
            "Feb": 908.0,
            "Mar": 1422.0,
            "Apr": 1494.0,
            "May": 1216.0,
            "Jun": 1226.0,
            "Jul": 1042.0,
            "Aug": 1379.0,
            "Sep": 710.0,
            "Oct": 573.0,
            "Nov": 572.0,
            "Dec": 1747.0
        },
        "categories": [
            "TOY",
            "BKS",
            "FUR",
            "SPR",
            "CLT"
        ]
    },
    {
        "name": "Paul Vazquez",
        "region": "South",
        "total_sales": 15084.0,
        "monthly_breakdown": {
            "Jan": 1360.0,
            "Feb": 1127.0,
            "Mar": 533.0,
            "Apr": 914.0,
            "May": 1526.0,
            "Jun": 1783.0,
            "Jul": 836.0,
            "Aug": 1101.0,
            "Sep": 752.0,
            "Oct": 1858.0,
            "Nov": 1388.0,
            "Dec": 1906.0
        },
        "categories": [
            "BKS"
        ]
    },
    {
        "name": "Anna Harper",
        "region": "East",
        "total_sales": 14290.0,
        "monthly_breakdown": {
            "Jan": 833.0,
            "Feb": 952.0,
            "Mar": 1640.0,
            "Apr": 928.0,
            "May": 579.0,
            "Jun": 1363.0,
            "Jul": 1911.0,
            "Aug": 611.0,
            "Sep": 1429.0,
            "Oct": 1217.0,
            "Nov": 967.0,
            "Dec": 1860.0
        },
        "categories": [
            "SPR",
            "ELE",
            "AUT"
        ]
    },
    {
        "name": "Rhonda Robertson",
        "region": "West",
        "total_sales": 16917.0,
        "monthly_breakdown": {
            "Jan": 1141.0,
            "Feb": 853.0,
            "Mar": 885.0,
            "Apr": 1973.0,
            "May": 1921.0,
            "Jun": 1472.0,
            "Jul": 671.0,
            "Aug": 1320.0,
            "Sep": 1318.0,
            "Oct": 1831.0,
            "Nov": 1769.0,
            "Dec": 1763.0
        },
        "categories": [
            "TOY",
            "BKS"
        ]
    },
    {
        "name": "Michelle Young",
        "region": "Central",
        "total_sales": 14716.0,
        "monthly_breakdown": {
            "Jan": 1076.0,
            "Feb": 1913.0,
            "Mar": 1879.0,
            "Apr": 903.0,
            "May": 671.0,
            "Jun": 1641.0,
            "Jul": 586.0,
            "Aug": 1425.0,
            "Sep": 601.0,
            "Oct": 1368.0,
            "Nov": 1105.0,
            "Dec": 1548.0
        },
        "categories": [
            "TOY",
            "CLT"
        ]
    },
    {
        "name": "Kyle Adams",
        "region": "Central",
        "total_sales": 17806.0,
        "monthly_breakdown": {
            "Jan": 1635.0,
            "Feb": 1886.0,
            "Mar": 1840.0,
            "Apr": 1240.0,
            "May": 1454.0,
            "Jun": 1653.0,
            "Jul": 1948.0,
            "Aug": 645.0,
            "Sep": 1405.0,
            "Oct": 940.0,
            "Nov": 1212.0,
            "Dec": 1948.0
        },
        "categories": [
            "TOY",
            "AUT",
            "ELE",
            "SPR"
        ]
    },
    {
        "name": "Ronald Lambert",
        "region": "Central",
        "total_sales": 14736.0,
        "monthly_breakdown": {
            "Jan": 1961.0,
            "Feb": 1471.0,
            "Mar": 1650.0,
            "Apr": 1579.0,
            "May": 1312.0,
            "Jun": 850.0,
            "Jul": 1392.0,
            "Aug": 1448.0,
            "Sep": 731.0,
            "Oct": 519.0,
            "Nov": 790.0,
            "Dec": 1033.0
        },
        "categories": [
            "CLT",
            "HOM",
            "SPR"
        ]
    },
    {
        "name": "Stephanie Bauer",
        "region": "East",
        "total_sales": 15056.0,
        "monthly_breakdown": {
            "Jan": 1987.0,
            "Feb": 1487.0,
            "Mar": 640.0,
            "Apr": 1149.0,
            "May": 1259.0,
            "Jun": 630.0,
            "Jul": 1733.0,
            "Aug": 1190.0,
            "Sep": 1761.0,
            "Oct": 860.0,
            "Nov": 1107.0,
            "Dec": 1253.0
        },
        "categories": [
            "TOY"
        ]
    },
    {
        "name": "Christina Arroyo",
        "region": "East",
        "total_sales": 14399.0,
        "monthly_breakdown": {
            "Jan": 1245.0,
            "Feb": 1297.0,
            "Mar": 693.0,
            "Apr": 1661.0,
            "May": 1894.0,
            "Jun": 1081.0,
            "Jul": 714.0,
            "Aug": 594.0,
            "Sep": 1153.0,
            "Oct": 1530.0,
            "Nov": 1542.0,
            "Dec": 995.0
        },
        "categories": [
            "TOY",
            "CLT"
        ]
    },
    {
        "name": "Melissa Brown",
        "region": "East",
        "total_sales": 15143.0,
        "monthly_breakdown": {
            "Jan": 1485.0,
            "Feb": 925.0,
            "Mar": 1944.0,
            "Apr": 1648.0,
            "May": 1860.0,
            "Jun": 597.0,
            "Jul": 1423.0,
            "Aug": 1026.0,
            "Sep": 961.0,
            "Oct": 1206.0,
            "Nov": 1539.0,
            "Dec": 529.0
        },
        "categories": [
            "SPR",
            "TOY",
            "BKS"
        ]
    },
    {
        "name": "Elizabeth Hendricks",
        "region": "West",
        "total_sales": 15415.0,
        "monthly_breakdown": {
            "Jan": 1491.0,
            "Feb": 1310.0,
            "Mar": 1614.0,
            "Apr": 893.0,
            "May": 1072.0,
            "Jun": 989.0,
            "Jul": 822.0,
            "Aug": 1223.0,
            "Sep": 1462.0,
            "Oct": 1487.0,
            "Nov": 1997.0,
            "Dec": 1055.0
        },
        "categories": [
            "HOM"
        ]
    },
    {
        "name": "Kurt Palmer",
        "region": "East",
        "total_sales": 16395.0,
        "monthly_breakdown": {
            "Jan": 803.0,
            "Feb": 1970.0,
            "Mar": 976.0,
            "Apr": 1240.0,
            "May": 920.0,
            "Jun": 1379.0,
            "Jul": 1393.0,
            "Aug": 1139.0,
            "Sep": 1361.0,
            "Oct": 1877.0,
            "Nov": 1530.0,
            "Dec": 1807.0
        },
        "categories": [
            "CLT"
        ]
    },
    {
        "name": "Chad Graham",
        "region": "West",
        "total_sales": 17979.0,
        "monthly_breakdown": {
            "Jan": 1945.0,
            "Feb": 1979.0,
            "Mar": 1906.0,
            "Apr": 695.0,
            "May": 1618.0,
            "Jun": 1476.0,
            "Jul": 1272.0,
            "Aug": 1127.0,
            "Sep": 1176.0,
            "Oct": 1244.0,
            "Nov": 1860.0,
            "Dec": 1681.0
        },
        "categories": [
            "ELE",
            "SPR",
            "HOM"
        ]
    },
    {
        "name": "Joseph Harris",
        "region": "South",
        "total_sales": 13415.0,
        "monthly_breakdown": {
            "Jan": 1017.0,
            "Feb": 906.0,
            "Mar": 1067.0,
            "Apr": 651.0,
            "May": 1004.0,
            "Jun": 593.0,
            "Jul": 1926.0,
            "Aug": 985.0,
            "Sep": 1355.0,
            "Oct": 1402.0,
            "Nov": 1618.0,
            "Dec": 891.0
        },
        "categories": [
            "FUR",
            "HOM",
            "AUT"
        ]
    },
    {
        "name": "Bernard Dixon",
        "region": "Central",
        "total_sales": 14592.0,
        "monthly_breakdown": {
            "Jan": 940.0,
            "Feb": 513.0,
            "Mar": 1063.0,
            "Apr": 1091.0,
            "May": 687.0,
            "Jun": 1374.0,
            "Jul": 1473.0,
            "Aug": 1120.0,
            "Sep": 1691.0,
            "Oct": 1653.0,
            "Nov": 1293.0,
            "Dec": 1694.0
        },
        "categories": [
            "CLT",
            "TOY",
            "ELE",
            "FUR",
            "BKS"
        ]
    },
    {
        "name": "Joshua Sanford",
        "region": "South",
        "total_sales": 13590.0,
        "monthly_breakdown": {
            "Jan": 1182.0,
            "Feb": 1653.0,
            "Mar": 977.0,
            "Apr": 890.0,
            "May": 1295.0,
            "Jun": 735.0,
            "Jul": 530.0,
            "Aug": 631.0,
            "Sep": 1254.0,
            "Oct": 1605.0,
            "Nov": 1186.0,
            "Dec": 1652.0
        },
        "categories": [
            "HOM",
            "CLT",
            "BKS",
            "AUT"
        ]
    },
    {
        "name": "Christine Murphy",
        "region": "North",
        "total_sales": 14543.0,
        "monthly_breakdown": {
            "Jan": 1947.0,
            "Feb": 933.0,
            "Mar": 1677.0,
            "Apr": 1087.0,
            "May": 564.0,
            "Jun": 867.0,
            "Jul": 1332.0,
            "Aug": 1094.0,
            "Sep": 914.0,
            "Oct": 728.0,
            "Nov": 1508.0,
            "Dec": 1892.0
        },
        "categories": [
            "HOM",
            "BKS",
            "CLT",
            "SPR",
            "FUR"
        ]
    },
    {
        "name": "Melissa Juarez",
        "region": "South",
        "total_sales": 13882.0,
        "monthly_breakdown": {
            "Jan": 1559.0,
            "Feb": 1229.0,
            "Mar": 705.0,
            "Apr": 991.0,
            "May": 817.0,
            "Jun": 1631.0,
            "Jul": 1152.0,
            "Aug": 688.0,
            "Sep": 1520.0,
            "Oct": 977.0,
            "Nov": 1684.0,
            "Dec": 929.0
        },
        "categories": [
            "TOY",
            "BKS"
        ]
    },
    {
        "name": "William Ross",
        "region": "Central",
        "total_sales": 12260.0,
        "monthly_breakdown": {
            "Jan": 529.0,
            "Feb": 1258.0,
            "Mar": 1098.0,
            "Apr": 922.0,
            "May": 1599.0,
            "Jun": 887.0,
            "Jul": 1912.0,
            "Aug": 924.0,
            "Sep": 1090.0,
            "Oct": 705.0,
            "Nov": 775.0,
            "Dec": 561.0
        },
        "categories": [
            "SPR",
            "AUT"
        ]
    },
    {
        "name": "Denise Fowler",
        "region": "East",
        "total_sales": 15751.0,
        "monthly_breakdown": {
            "Jan": 985.0,
            "Feb": 1686.0,
            "Mar": 1741.0,
            "Apr": 965.0,
            "May": 1191.0,
            "Jun": 1872.0,
            "Jul": 543.0,
            "Aug": 1243.0,
            "Sep": 1207.0,
            "Oct": 773.0,
            "Nov": 1898.0,
            "Dec": 1647.0
        },
        "categories": [
            "CLT",
            "TOY"
        ]
    },
    {
        "name": "Cory Odom",
        "region": "Central",
        "total_sales": 19033.0,
        "monthly_breakdown": {
            "Jan": 1894.0,
            "Feb": 1963.0,
            "Mar": 881.0,
            "Apr": 1743.0,
            "May": 1242.0,
            "Jun": 1915.0,
            "Jul": 1997.0,
            "Aug": 1069.0,
            "Sep": 1704.0,
            "Oct": 1135.0,
            "Nov": 1510.0,
            "Dec": 1980.0
        },
        "categories": [
            "SPR",
            "HOM"
        ]
    },
    {
        "name": "Shawn Washington",
        "region": "East",
        "total_sales": 18255.0,
        "monthly_breakdown": {
            "Jan": 1412.0,
            "Feb": 1137.0,
            "Mar": 1904.0,
            "Apr": 1496.0,
            "May": 1864.0,
            "Jun": 818.0,
            "Jul": 1458.0,
            "Aug": 1846.0,
            "Sep": 1893.0,
            "Oct": 1130.0,
            "Nov": 1382.0,
            "Dec": 1915.0
        },
        "categories": [
            "SPR"
        ]
    },
    {
        "name": "Matthew Kennedy",
        "region": "Central",
        "total_sales": 15158.0,
        "monthly_breakdown": {
            "Jan": 730.0,
            "Feb": 747.0,
            "Mar": 1053.0,
            "Apr": 1224.0,
            "May": 1941.0,
            "Jun": 961.0,
            "Jul": 1101.0,
            "Aug": 1222.0,
            "Sep": 868.0,
            "Oct": 1919.0,
            "Nov": 1609.0,
            "Dec": 1783.0
        },
        "categories": [
            "ELE",
            "HOM",
            "SPR"
        ]
    },
    {
        "name": "Jennifer Pham",
        "region": "South",
        "total_sales": 16143.0,
        "monthly_breakdown": {
            "Jan": 1476.0,
            "Feb": 1446.0,
            "Mar": 1844.0,
            "Apr": 729.0,
            "May": 759.0,
            "Jun": 1742.0,
            "Jul": 1868.0,
            "Aug": 1455.0,
            "Sep": 1251.0,
            "Oct": 706.0,
            "Nov": 1907.0,
            "Dec": 960.0
        },
        "categories": [
            "AUT",
            "HOM",
            "FUR",
            "ELE",
            "TOY"
        ]
    },
    {
        "name": "Joy Jones",
        "region": "South",
        "total_sales": 14511.0,
        "monthly_breakdown": {
            "Jan": 650.0,
            "Feb": 1234.0,
            "Mar": 1776.0,
            "Apr": 618.0,
            "May": 771.0,
            "Jun": 818.0,
            "Jul": 1997.0,
            "Aug": 1550.0,
            "Sep": 1960.0,
            "Oct": 1588.0,
            "Nov": 802.0,
            "Dec": 747.0
        },
        "categories": [
            "CLT"
        ]
    },
    {
        "name": "Lisa Smith",
        "region": "West",
        "total_sales": 11372.0,
        "monthly_breakdown": {
            "Jan": 1113.0,
            "Feb": 1261.0,
            "Mar": 967.0,
            "Apr": 730.0,
            "May": 508.0,
            "Jun": 1050.0,
            "Jul": 1187.0,
            "Aug": 620.0,
            "Sep": 654.0,
            "Oct": 917.0,
            "Nov": 1048.0,
            "Dec": 1317.0
        },
        "categories": [
            "TOY"
        ]
    },
    {
        "name": "Brian Nelson",
        "region": "West",
        "total_sales": 16442.0,
        "monthly_breakdown": {
            "Jan": 1062.0,
            "Feb": 1945.0,
            "Mar": 1762.0,
            "Apr": 1502.0,
            "May": 884.0,
            "Jun": 1130.0,
            "Jul": 1728.0,
            "Aug": 1985.0,
            "Sep": 1281.0,
            "Oct": 780.0,
            "Nov": 1512.0,
            "Dec": 871.0
        },
        "categories": [
            "HOM",
            "SPR"
        ]
    },
    {
        "name": "Steven Le",
        "region": "West",
        "total_sales": 11821.0,
        "monthly_breakdown": {
            "Jan": 957.0,
            "Feb": 822.0,
            "Mar": 680.0,
            "Apr": 1150.0,
            "May": 644.0,
            "Jun": 1512.0,
            "Jul": 1560.0,
            "Aug": 1162.0,
            "Sep": 807.0,
            "Oct": 676.0,
            "Nov": 550.0,
            "Dec": 1301.0
        },
        "categories": [
            "ELE",
            "AUT",
            "TOY",
            "FUR"
        ]
    },
    {
        "name": "Isaac Walker",
        "region": "South",
        "total_sales": 13528.0,
        "monthly_breakdown": {
            "Jan": 1548.0,
            "Feb": 749.0,
            "Mar": 1936.0,
            "Apr": 1276.0,
            "May": 568.0,
            "Jun": 1085.0,
            "Jul": 1764.0,
            "Aug": 824.0,
            "Sep": 1260.0,
            "Oct": 781.0,
            "Nov": 841.0,
            "Dec": 896.0
        },
        "categories": [
            "SPR",
            "HOM",
            "CLT",
            "ELE"
        ]
    },
    {
        "name": "Vanessa Jackson",
        "region": "Central",
        "total_sales": 15541.0,
        "monthly_breakdown": {
            "Jan": 1520.0,
            "Feb": 1277.0,
            "Mar": 865.0,
            "Apr": 507.0,
            "May": 1622.0,
            "Jun": 1068.0,
            "Jul": 1483.0,
            "Aug": 1380.0,
            "Sep": 993.0,
            "Oct": 1808.0,
            "Nov": 1545.0,
            "Dec": 1473.0
        },
        "categories": [
            "ELE"
        ]
    },
    {
        "name": "Drew Schultz",
        "region": "Central",
        "total_sales": 14899.0,
        "monthly_breakdown": {
            "Jan": 1079.0,
            "Feb": 1681.0,
            "Mar": 1158.0,
            "Apr": 1729.0,
            "May": 712.0,
            "Jun": 1335.0,
            "Jul": 1623.0,
            "Aug": 1622.0,
            "Sep": 1121.0,
            "Oct": 826.0,
            "Nov": 508.0,
            "Dec": 1505.0
        },
        "categories": [
            "HOM",
            "SPR",
            "FUR",
            "BKS",
            "TOY"
        ]
    },
    {
        "name": "Pamela Ponce",
        "region": "East",
        "total_sales": 13416.0,
        "monthly_breakdown": {
            "Jan": 874.0,
            "Feb": 1495.0,
            "Mar": 533.0,
            "Apr": 729.0,
            "May": 1679.0,
            "Jun": 915.0,
            "Jul": 609.0,
            "Aug": 991.0,
            "Sep": 1747.0,
            "Oct": 1691.0,
            "Nov": 1154.0,
            "Dec": 999.0
        },
        "categories": [
            "SPR",
            "BKS",
            "ELE",
            "HOM",
            "CLT"
        ]
    },
    {
        "name": "Whitney Rodriguez",
        "region": "South",
        "total_sales": 16184.0,
        "monthly_breakdown": {
            "Jan": 1389.0,
            "Feb": 700.0,
            "Mar": 1374.0,
            "Apr": 665.0,
            "May": 1828.0,
            "Jun": 1634.0,
            "Jul": 1139.0,
            "Aug": 625.0,
            "Sep": 1386.0,
            "Oct": 1786.0,
            "Nov": 1781.0,
            "Dec": 1877.0
        },
        "categories": [
            "BKS",
            "SPR",
            "AUT"
        ]
    },
    {
        "name": "David Mason",
        "region": "East",
        "total_sales": 16741.0,
        "monthly_breakdown": {
            "Jan": 1172.0,
            "Feb": 1740.0,
            "Mar": 1631.0,
            "Apr": 1388.0,
            "May": 1802.0,
            "Jun": 1096.0,
            "Jul": 1008.0,
            "Aug": 886.0,
            "Sep": 1716.0,
            "Oct": 1865.0,
            "Nov": 720.0,
            "Dec": 1717.0
        },
        "categories": [
            "TOY",
            "FUR",
            "BKS"
        ]
    },
    {
        "name": "Paul Mitchell",
        "region": "South",
        "total_sales": 18043.0,
        "monthly_breakdown": {
            "Jan": 935.0,
            "Feb": 1829.0,
            "Mar": 1646.0,
            "Apr": 1311.0,
            "May": 1720.0,
            "Jun": 1975.0,
            "Jul": 1435.0,
            "Aug": 1874.0,
            "Sep": 1337.0,
            "Oct": 1167.0,
            "Nov": 1017.0,
            "Dec": 1797.0
        },
        "categories": [
            "TOY"
        ]
    },
    {
        "name": "Dakota Thomas",
        "region": "North",
        "total_sales": 14256.0,
        "monthly_breakdown": {
            "Jan": 1809.0,
            "Feb": 1525.0,
            "Mar": 975.0,
            "Apr": 1323.0,
            "May": 706.0,
            "Jun": 1709.0,
            "Jul": 1531.0,
            "Aug": 579.0,
            "Sep": 820.0,
            "Oct": 536.0,
            "Nov": 882.0,
            "Dec": 1861.0
        },
        "categories": [
            "HOM"
        ]
    },
    {
        "name": "Tanya Coleman",
        "region": "North",
        "total_sales": 14873.0,
        "monthly_breakdown": {
            "Jan": 637.0,
            "Feb": 1304.0,
            "Mar": 1523.0,
            "Apr": 1311.0,
            "May": 1199.0,
            "Jun": 1775.0,
            "Jul": 1036.0,
            "Aug": 1073.0,
            "Sep": 995.0,
            "Oct": 1542.0,
            "Nov": 829.0,
            "Dec": 1649.0
        },
        "categories": [
            "FUR",
            "SPR",
            "ELE",
            "AUT"
        ]
    },
    {
        "name": "Luke Harris",
        "region": "East",
        "total_sales": 13650.0,
        "monthly_breakdown": {
            "Jan": 1186.0,
            "Feb": 1251.0,
            "Mar": 1021.0,
            "Apr": 613.0,
            "May": 924.0,
            "Jun": 871.0,
            "Jul": 1543.0,
            "Aug": 1696.0,
            "Sep": 1508.0,
            "Oct": 1443.0,
            "Nov": 671.0,
            "Dec": 923.0
        },
        "categories": [
            "CLT",
            "FUR",
            "ELE"
        ]
    },
    {
        "name": "Bruce Martin",
        "region": "North",
        "total_sales": 12412.0,
        "monthly_breakdown": {
            "Jan": 911.0,
            "Feb": 622.0,
            "Mar": 601.0,
            "Apr": 1071.0,
            "May": 1272.0,
            "Jun": 843.0,
            "Jul": 613.0,
            "Aug": 1089.0,
            "Sep": 1045.0,
            "Oct": 1971.0,
            "Nov": 1079.0,
            "Dec": 1295.0
        },
        "categories": [
            "SPR",
            "FUR",
            "BKS",
            "HOM",
            "TOY"
        ]
    },
    {
        "name": "Mitchell Mills",
        "region": "East",
        "total_sales": 13502.0,
        "monthly_breakdown": {
            "Jan": 537.0,
            "Feb": 1265.0,
            "Mar": 882.0,
            "Apr": 1720.0,
            "May": 1335.0,
            "Jun": 1749.0,
            "Jul": 748.0,
            "Aug": 662.0,
            "Sep": 1124.0,
            "Oct": 1175.0,
            "Nov": 543.0,
            "Dec": 1762.0
        },
        "categories": [
            "BKS",
            "HOM",
            "CLT"
        ]
    },
    {
        "name": "Brenda Chen",
        "region": "West",
        "total_sales": 14381.0,
        "monthly_breakdown": {
            "Jan": 1487.0,
            "Feb": 626.0,
            "Mar": 1436.0,
            "Apr": 1346.0,
            "May": 1141.0,
            "Jun": 1158.0,
            "Jul": 1973.0,
            "Aug": 927.0,
            "Sep": 1374.0,
            "Oct": 661.0,
            "Nov": 790.0,
            "Dec": 1462.0
        },
        "categories": [
            "AUT",
            "TOY",
            "CLT",
            "SPR"
        ]
    },
    {
        "name": "Richard Smith",
        "region": "Central",
        "total_sales": 15674.0,
        "monthly_breakdown": {
            "Jan": 1215.0,
            "Feb": 1334.0,
            "Mar": 1869.0,
            "Apr": 1454.0,
            "May": 1345.0,
            "Jun": 554.0,
            "Jul": 1468.0,
            "Aug": 1771.0,
            "Sep": 1537.0,
            "Oct": 694.0,
            "Nov": 1088.0,
            "Dec": 1345.0
        },
        "categories": [
            "BKS",
            "CLT",
            "SPR",
            "AUT",
            "ELE"
        ]
    },
    {
        "name": "Desiree Taylor",
        "region": "North",
        "total_sales": 14088.0,
        "monthly_breakdown": {
            "Jan": 1372.0,
            "Feb": 1625.0,
            "Mar": 784.0,
            "Apr": 533.0,
            "May": 1300.0,
            "Jun": 1356.0,
            "Jul": 541.0,
            "Aug": 1797.0,
            "Sep": 551.0,
            "Oct": 1376.0,
            "Nov": 1263.0,
            "Dec": 1590.0
        },
        "categories": [
            "SPR",
            "BKS",
            "CLT",
            "HOM",
            "TOY"
        ]
    },
    {
        "name": "Connor Henry",
        "region": "North",
        "total_sales": 16631.0,
        "monthly_breakdown": {
            "Jan": 1948.0,
            "Feb": 1566.0,
            "Mar": 1537.0,
            "Apr": 1411.0,
            "May": 1545.0,
            "Jun": 1643.0,
            "Jul": 580.0,
            "Aug": 1259.0,
            "Sep": 1101.0,
            "Oct": 1193.0,
            "Nov": 1809.0,
            "Dec": 1039.0
        },
        "categories": [
            "SPR",
            "FUR",
            "CLT",
            "HOM",
            "TOY"
        ]
    },
    {
        "name": "John Holt",
        "region": "North",
        "total_sales": 16029.0,
        "monthly_breakdown": {
            "Jan": 1080.0,
            "Feb": 1979.0,
            "Mar": 1192.0,
            "Apr": 776.0,
            "May": 1250.0,
            "Jun": 1282.0,
            "Jul": 1431.0,
            "Aug": 1496.0,
            "Sep": 1540.0,
            "Oct": 1908.0,
            "Nov": 1274.0,
            "Dec": 821.0
        },
        "categories": [
            "SPR"
        ]
    },
    {
        "name": "Andrew Walker",
        "region": "South",
        "total_sales": 13574.0,
        "monthly_breakdown": {
            "Jan": 729.0,
            "Feb": 974.0,
            "Mar": 974.0,
            "Apr": 1274.0,
            "May": 698.0,
            "Jun": 1331.0,
            "Jul": 983.0,
            "Aug": 1096.0,
            "Sep": 1294.0,
            "Oct": 654.0,
            "Nov": 1682.0,
            "Dec": 1885.0
        },
        "categories": [
            "TOY",
            "SPR",
            "ELE",
            "HOM",
            "AUT"
        ]
    },
    {
        "name": "Angela Martin",
        "region": "Central",
        "total_sales": 13008.0,
        "monthly_breakdown": {
            "Jan": 723.0,
            "Feb": 1360.0,
            "Mar": 560.0,
            "Apr": 704.0,
            "May": 1004.0,
            "Jun": 1373.0,
            "Jul": 1336.0,
            "Aug": 1681.0,
            "Sep": 1347.0,
            "Oct": 1034.0,
            "Nov": 540.0,
            "Dec": 1346.0
        },
        "categories": [
            "CLT",
            "AUT"
        ]
    },
    {
        "name": "Nathan Cruz",
        "region": "Central",
        "total_sales": 18449.0,
        "monthly_breakdown": {
            "Jan": 1412.0,
            "Feb": 1437.0,
            "Mar": 1731.0,
            "Apr": 1609.0,
            "May": 1880.0,
            "Jun": 1518.0,
            "Jul": 589.0,
            "Aug": 1341.0,
            "Sep": 1800.0,
            "Oct": 1943.0,
            "Nov": 1682.0,
            "Dec": 1507.0
        },
        "categories": [
            "BKS"
        ]
    },
    {
        "name": "Amber Hamilton",
        "region": "East",
        "total_sales": 17146.0,
        "monthly_breakdown": {
            "Jan": 1211.0,
            "Feb": 612.0,
            "Mar": 1519.0,
            "Apr": 1159.0,
            "May": 1793.0,
            "Jun": 1303.0,
            "Jul": 1888.0,
            "Aug": 1546.0,
            "Sep": 1872.0,
            "Oct": 1787.0,
            "Nov": 1674.0,
            "Dec": 782.0
        },
        "categories": [
            "BKS"
        ]
    },
    {
        "name": "Amy Grant",
        "region": "South",
        "total_sales": 12934.0,
        "monthly_breakdown": {
            "Jan": 627.0,
            "Feb": 874.0,
            "Mar": 1544.0,
            "Apr": 945.0,
            "May": 1848.0,
            "Jun": 949.0,
            "Jul": 556.0,
            "Aug": 670.0,
            "Sep": 1934.0,
            "Oct": 1553.0,
            "Nov": 566.0,
            "Dec": 868.0
        },
        "categories": [
            "SPR",
            "FUR",
            "AUT"
        ]
    },
    {
        "name": "Amanda Whitaker",
        "region": "Central",
        "total_sales": 14617.0,
        "monthly_breakdown": {
            "Jan": 1502.0,
            "Feb": 1349.0,
            "Mar": 804.0,
            "Apr": 1833.0,
            "May": 764.0,
            "Jun": 733.0,
            "Jul": 1897.0,
            "Aug": 921.0,
            "Sep": 669.0,
            "Oct": 1733.0,
            "Nov": 1184.0,
            "Dec": 1228.0
        },
        "categories": [
            "FUR",
            "AUT"
        ]
    },
    {
        "name": "Joshua Carey",
        "region": "West",
        "total_sales": 13888.0,
        "monthly_breakdown": {
            "Jan": 1400.0,
            "Feb": 1422.0,
            "Mar": 1016.0,
            "Apr": 1709.0,
            "May": 1256.0,
            "Jun": 1059.0,
            "Jul": 1289.0,
            "Aug": 1058.0,
            "Sep": 922.0,
            "Oct": 666.0,
            "Nov": 645.0,
            "Dec": 1446.0
        },
        "categories": [
            "FUR",
            "BKS"
        ]
    },
    {
        "name": "Tammy Chang",
        "region": "Central",
        "total_sales": 16469.0,
        "monthly_breakdown": {
            "Jan": 517.0,
            "Feb": 1608.0,
            "Mar": 1614.0,
            "Apr": 958.0,
            "May": 1645.0,
            "Jun": 1880.0,
            "Jul": 760.0,
            "Aug": 1612.0,
            "Sep": 793.0,
            "Oct": 1675.0,
            "Nov": 1522.0,
            "Dec": 1885.0
        },
        "categories": [
            "FUR"
        ]
    },
    {
        "name": "Wanda Hamilton",
        "region": "North",
        "total_sales": 14452.0,
        "monthly_breakdown": {
            "Jan": 513.0,
            "Feb": 1905.0,
            "Mar": 1845.0,
            "Apr": 682.0,
            "May": 1494.0,
            "Jun": 754.0,
            "Jul": 1687.0,
            "Aug": 1801.0,
            "Sep": 964.0,
            "Oct": 960.0,
            "Nov": 903.0,
            "Dec": 944.0
        },
        "categories": [
            "CLT"
        ]
    },
    {
        "name": "Robert Tanner",
        "region": "Central",
        "total_sales": 12579.0,
        "monthly_breakdown": {
            "Jan": 1026.0,
            "Feb": 1985.0,
            "Mar": 566.0,
            "Apr": 970.0,
            "May": 642.0,
            "Jun": 1258.0,
            "Jul": 1179.0,
            "Aug": 513.0,
            "Sep": 775.0,
            "Oct": 1559.0,
            "Nov": 1200.0,
            "Dec": 906.0
        },
        "categories": [
            "ELE",
            "BKS"
        ]
    },
    {
        "name": "Michael Little",
        "region": "Central",
        "total_sales": 17512.0,
        "monthly_breakdown": {
            "Jan": 1204.0,
            "Feb": 1170.0,
            "Mar": 1982.0,
            "Apr": 1988.0,
            "May": 1569.0,
            "Jun": 1856.0,
            "Jul": 1347.0,
            "Aug": 1373.0,
            "Sep": 1930.0,
            "Oct": 1325.0,
            "Nov": 1186.0,
            "Dec": 582.0
        },
        "categories": [
            "SPR",
            "BKS",
            "TOY",
            "AUT",
            "ELE"
        ]
    },
    {
        "name": "Teresa Franklin",
        "region": "North",
        "total_sales": 12227.0,
        "monthly_breakdown": {
            "Jan": 625.0,
            "Feb": 1256.0,
            "Mar": 1145.0,
            "Apr": 703.0,
            "May": 1190.0,
            "Jun": 504.0,
            "Jul": 993.0,
            "Aug": 614.0,
            "Sep": 1458.0,
            "Oct": 669.0,
            "Nov": 1294.0,
            "Dec": 1776.0
        },
        "categories": [
            "AUT",
            "BKS",
            "FUR",
            "HOM",
            "SPR"
        ]
    },
    {
        "name": "Holly Marquez",
        "region": "West",
        "total_sales": 14897.0,
        "monthly_breakdown": {
            "Jan": 865.0,
            "Feb": 1204.0,
            "Mar": 1739.0,
            "Apr": 1625.0,
            "May": 966.0,
            "Jun": 583.0,
            "Jul": 761.0,
            "Aug": 1783.0,
            "Sep": 1224.0,
            "Oct": 1390.0,
            "Nov": 1399.0,
            "Dec": 1358.0
        },
        "categories": [
            "SPR",
            "CLT",
            "AUT",
            "BKS"
        ]
    },
    {
        "name": "Natalie Wood",
        "region": "West",
        "total_sales": 15957.0,
        "monthly_breakdown": {
            "Jan": 1682.0,
            "Feb": 1139.0,
            "Mar": 614.0,
            "Apr": 1080.0,
            "May": 1672.0,
            "Jun": 698.0,
            "Jul": 1640.0,
            "Aug": 1440.0,
            "Sep": 1597.0,
            "Oct": 1923.0,
            "Nov": 1754.0,
            "Dec": 718.0
        },
        "categories": [
            "HOM"
        ]
    },
    {
        "name": "Brittany Romero",
        "region": "West",
        "total_sales": 16884.0,
        "monthly_breakdown": {
            "Jan": 1273.0,
            "Feb": 1728.0,
            "Mar": 1848.0,
            "Apr": 814.0,
            "May": 1367.0,
            "Jun": 1728.0,
            "Jul": 1813.0,
            "Aug": 783.0,
            "Sep": 1762.0,
            "Oct": 1212.0,
            "Nov": 1482.0,
            "Dec": 1074.0
        },
        "categories": [
            "FUR",
            "TOY",
            "SPR",
            "HOM",
            "BKS"
        ]
    },
    {
        "name": "Andrea Williams",
        "region": "West",
        "total_sales": 13466.0,
        "monthly_breakdown": {
            "Jan": 1722.0,
            "Feb": 1548.0,
            "Mar": 902.0,
            "Apr": 1097.0,
            "May": 1209.0,
            "Jun": 501.0,
            "Jul": 1359.0,
            "Aug": 1306.0,
            "Sep": 790.0,
            "Oct": 1181.0,
            "Nov": 1118.0,
            "Dec": 733.0
        },
        "categories": [
            "AUT"
        ]
    },
    {
        "name": "Casey Chang",
        "region": "Central",
        "total_sales": 11193.0,
        "monthly_breakdown": {
            "Jan": 1277.0,
            "Feb": 671.0,
            "Mar": 1510.0,
            "Apr": 1222.0,
            "May": 747.0,
            "Jun": 768.0,
            "Jul": 570.0,
            "Aug": 751.0,
            "Sep": 1806.0,
            "Oct": 514.0,
            "Nov": 782.0,
            "Dec": 575.0
        },
        "categories": [
            "SPR",
            "HOM"
        ]
    },
    {
        "name": "Amanda Taylor",
        "region": "South",
        "total_sales": 13107.0,
        "monthly_breakdown": {
            "Jan": 745.0,
            "Feb": 1248.0,
            "Mar": 888.0,
            "Apr": 1199.0,
            "May": 523.0,
            "Jun": 764.0,
            "Jul": 1761.0,
            "Aug": 909.0,
            "Sep": 1160.0,
            "Oct": 1128.0,
            "Nov": 1713.0,
            "Dec": 1069.0
        },
        "categories": [
            "CLT",
            "HOM",
            "FUR"
        ]
    },
    {
        "name": "Edwin Frederick",
        "region": "Central",
        "total_sales": 13484.0,
        "monthly_breakdown": {
            "Jan": 767.0,
            "Feb": 1267.0,
            "Mar": 795.0,
            "Apr": 1304.0,
            "May": 1344.0,
            "Jun": 698.0,
            "Jul": 1301.0,
            "Aug": 680.0,
            "Sep": 1480.0,
            "Oct": 1164.0,
            "Nov": 712.0,
            "Dec": 1972.0
        },
        "categories": [
            "TOY"
        ]
    },
    {
        "name": "Tanya Steele",
        "region": "Central",
        "total_sales": 13830.0,
        "monthly_breakdown": {
            "Jan": 974.0,
            "Feb": 1877.0,
            "Mar": 1200.0,
            "Apr": 980.0,
            "May": 1787.0,
            "Jun": 1405.0,
            "Jul": 1380.0,
            "Aug": 775.0,
            "Sep": 946.0,
            "Oct": 1353.0,
            "Nov": 539.0,
            "Dec": 614.0
        },
        "categories": [
            "CLT",
            "HOM",
            "TOY"
        ]
    },
    {
        "name": "Justin Lynn",
        "region": "South",
        "total_sales": 17231.0,
        "monthly_breakdown": {
            "Jan": 1652.0,
            "Feb": 1972.0,
            "Mar": 1796.0,
            "Apr": 1565.0,
            "May": 1051.0,
            "Jun": 791.0,
            "Jul": 1238.0,
            "Aug": 1408.0,
            "Sep": 1586.0,
            "Oct": 1656.0,
            "Nov": 1494.0,
            "Dec": 1022.0
        },
        "categories": [
            "HOM",
            "SPR"
        ]
    },
    {
        "name": "Thomas Ryan",
        "region": "North",
        "total_sales": 14659.0,
        "monthly_breakdown": {
            "Jan": 769.0,
            "Feb": 950.0,
            "Mar": 1377.0,
            "Apr": 1291.0,
            "May": 1404.0,
            "Jun": 1950.0,
            "Jul": 1549.0,
            "Aug": 947.0,
            "Sep": 1201.0,
            "Oct": 1489.0,
            "Nov": 1031.0,
            "Dec": 701.0
        },
        "categories": [
            "BKS",
            "ELE",
            "HOM",
            "SPR",
            "TOY"
        ]
    },
    {
        "name": "Jesus Mata",
        "region": "North",
        "total_sales": 14001.0,
        "monthly_breakdown": {
            "Jan": 1075.0,
            "Feb": 558.0,
            "Mar": 798.0,
            "Apr": 1664.0,
            "May": 1641.0,
            "Jun": 593.0,
            "Jul": 672.0,
            "Aug": 1436.0,
            "Sep": 1921.0,
            "Oct": 1598.0,
            "Nov": 1194.0,
            "Dec": 851.0
        },
        "categories": [
            "TOY",
            "HOM",
            "FUR",
            "BKS",
            "CLT"
        ]
    },
    {
        "name": "Victoria West",
        "region": "South",
        "total_sales": 14994.0,
        "monthly_breakdown": {
            "Jan": 696.0,
            "Feb": 973.0,
            "Mar": 767.0,
            "Apr": 634.0,
            "May": 1482.0,
            "Jun": 1897.0,
            "Jul": 1772.0,
            "Aug": 1325.0,
            "Sep": 1937.0,
            "Oct": 1021.0,
            "Nov": 1548.0,
            "Dec": 942.0
        },
        "categories": [
            "HOM",
            "CLT",
            "FUR"
        ]
    },
    {
        "name": "Michelle Mcgee",
        "region": "East",
        "total_sales": 14307.0,
        "monthly_breakdown": {
            "Jan": 784.0,
            "Feb": 910.0,
            "Mar": 1675.0,
            "Apr": 1153.0,
            "May": 553.0,
            "Jun": 1516.0,
            "Jul": 1174.0,
            "Aug": 808.0,
            "Sep": 1855.0,
            "Oct": 1700.0,
            "Nov": 1120.0,
            "Dec": 1059.0
        },
        "categories": [
            "ELE",
            "TOY",
            "AUT"
        ]
    },
    {
        "name": "Brian Smith",
        "region": "North",
        "total_sales": 15993.0,
        "monthly_breakdown": {
            "Jan": 1531.0,
            "Feb": 792.0,
            "Mar": 989.0,
            "Apr": 1973.0,
            "May": 539.0,
            "Jun": 1879.0,
            "Jul": 1343.0,
            "Aug": 1866.0,
            "Sep": 563.0,
            "Oct": 1826.0,
            "Nov": 1839.0,
            "Dec": 853.0
        },
        "categories": [
            "ELE",
            "HOM"
        ]
    },
    {
        "name": "Amanda Porter",
        "region": "North",
        "total_sales": 15642.0,
        "monthly_breakdown": {
            "Jan": 836.0,
            "Feb": 1399.0,
            "Mar": 1687.0,
            "Apr": 1531.0,
            "May": 862.0,
            "Jun": 1324.0,
            "Jul": 1037.0,
            "Aug": 1322.0,
            "Sep": 1835.0,
            "Oct": 1160.0,
            "Nov": 701.0,
            "Dec": 1948.0
        },
        "categories": [
            "HOM",
            "SPR",
            "FUR",
            "ELE",
            "AUT"
        ]
    },
    {
        "name": "Anna Williamson",
        "region": "Central",
        "total_sales": 16632.0,
        "monthly_breakdown": {
            "Jan": 953.0,
            "Feb": 1344.0,
            "Mar": 628.0,
            "Apr": 1320.0,
            "May": 1513.0,
            "Jun": 1137.0,
            "Jul": 1533.0,
            "Aug": 1644.0,
            "Sep": 1463.0,
            "Oct": 1601.0,
            "Nov": 1941.0,
            "Dec": 1555.0
        },
        "categories": [
            "SPR",
            "BKS"
        ]
    },
    {
        "name": "Ashley Edwards",
        "region": "Central",
        "total_sales": 14793.0,
        "monthly_breakdown": {
            "Jan": 1161.0,
            "Feb": 961.0,
            "Mar": 1383.0,
            "Apr": 1332.0,
            "May": 637.0,
            "Jun": 1608.0,
            "Jul": 806.0,
            "Aug": 1160.0,
            "Sep": 1622.0,
            "Oct": 1721.0,
            "Nov": 1770.0,
            "Dec": 632.0
        },
        "categories": [
            "CLT"
        ]
    },
    {
        "name": "Courtney Macdonald MD",
        "region": "North",
        "total_sales": 12731.0,
        "monthly_breakdown": {
            "Jan": 617.0,
            "Feb": 610.0,
            "Mar": 1221.0,
            "Apr": 568.0,
            "May": 1374.0,
            "Jun": 1303.0,
            "Jul": 1502.0,
            "Aug": 879.0,
            "Sep": 1952.0,
            "Oct": 1211.0,
            "Nov": 974.0,
            "Dec": 520.0
        },
        "categories": [
            "AUT",
            "HOM",
            "CLT",
            "ELE",
            "FUR"
        ]
    },
    {
        "name": "Victoria Henson",
        "region": "East",
        "total_sales": 14659.0,
        "monthly_breakdown": {
            "Jan": 746.0,
            "Feb": 802.0,
            "Mar": 1469.0,
            "Apr": 1674.0,
            "May": 1810.0,
            "Jun": 1959.0,
            "Jul": 602.0,
            "Aug": 1428.0,
            "Sep": 1050.0,
            "Oct": 1498.0,
            "Nov": 548.0,
            "Dec": 1073.0
        },
        "categories": [
            "CLT"
        ]
    },
    {
        "name": "Barbara Browning",
        "region": "North",
        "total_sales": 17560.0,
        "monthly_breakdown": {
            "Jan": 1964.0,
            "Feb": 1891.0,
            "Mar": 1299.0,
            "Apr": 1713.0,
            "May": 917.0,
            "Jun": 688.0,
            "Jul": 1273.0,
            "Aug": 1169.0,
            "Sep": 1656.0,
            "Oct": 1893.0,
            "Nov": 1744.0,
            "Dec": 1353.0
        },
        "categories": [
            "HOM",
            "TOY",
            "FUR",
            "ELE"
        ]
    },
    {
        "name": "Brenda Randolph",
        "region": "East",
        "total_sales": 15822.0,
        "monthly_breakdown": {
            "Jan": 1942.0,
            "Feb": 756.0,
            "Mar": 1834.0,
            "Apr": 1833.0,
            "May": 1097.0,
            "Jun": 685.0,
            "Jul": 1609.0,
            "Aug": 1312.0,
            "Sep": 1648.0,
            "Oct": 534.0,
            "Nov": 649.0,
            "Dec": 1923.0
        },
        "categories": [
            "SPR",
            "AUT",
            "BKS",
            "HOM"
        ]
    },
    {
        "name": "Amber Rodriguez",
        "region": "West",
        "total_sales": 17099.0,
        "monthly_breakdown": {
            "Jan": 1672.0,
            "Feb": 1753.0,
            "Mar": 1572.0,
            "Apr": 1059.0,
            "May": 1368.0,
            "Jun": 1187.0,
            "Jul": 1505.0,
            "Aug": 1992.0,
            "Sep": 1592.0,
            "Oct": 598.0,
            "Nov": 1707.0,
            "Dec": 1094.0
        },
        "categories": [
            "SPR"
        ]
    },
    {
        "name": "Bradley Stokes",
        "region": "West",
        "total_sales": 17310.0,
        "monthly_breakdown": {
            "Jan": 896.0,
            "Feb": 1986.0,
            "Mar": 1858.0,
            "Apr": 1303.0,
            "May": 558.0,
            "Jun": 1486.0,
            "Jul": 1886.0,
            "Aug": 1193.0,
            "Sep": 1911.0,
            "Oct": 1663.0,
            "Nov": 1562.0,
            "Dec": 1008.0
        },
        "categories": [
            "CLT"
        ]
    },
    {
        "name": "Damon Williams",
        "region": "North",
        "total_sales": 13730.0,
        "monthly_breakdown": {
            "Jan": 1426.0,
            "Feb": 1404.0,
            "Mar": 816.0,
            "Apr": 1895.0,
            "May": 613.0,
            "Jun": 1082.0,
            "Jul": 1000.0,
            "Aug": 1191.0,
            "Sep": 786.0,
            "Oct": 1347.0,
            "Nov": 1622.0,
            "Dec": 548.0
        },
        "categories": [
            "TOY"
        ]
    },
    {
        "name": "Thomas Martin",
        "region": "North",
        "total_sales": 16147.0,
        "monthly_breakdown": {
            "Jan": 654.0,
            "Feb": 1800.0,
            "Mar": 673.0,
            "Apr": 1711.0,
            "May": 513.0,
            "Jun": 1361.0,
            "Jul": 1171.0,
            "Aug": 1848.0,
            "Sep": 1855.0,
            "Oct": 1407.0,
            "Nov": 1723.0,
            "Dec": 1431.0
        },
        "categories": [
            "FUR",
            "ELE"
        ]
    },
    {
        "name": "David Rivas",
        "region": "South",
        "total_sales": 15440.0,
        "monthly_breakdown": {
            "Jan": 1752.0,
            "Feb": 913.0,
            "Mar": 1994.0,
            "Apr": 629.0,
            "May": 1583.0,
            "Jun": 750.0,
            "Jul": 721.0,
            "Aug": 1235.0,
            "Sep": 1081.0,
            "Oct": 1835.0,
            "Nov": 1582.0,
            "Dec": 1365.0
        },
        "categories": [
            "BKS",
            "ELE"
        ]
    },
    {
        "name": "Kara Johnson",
        "region": "South",
        "total_sales": 15507.0,
        "monthly_breakdown": {
            "Jan": 652.0,
            "Feb": 947.0,
            "Mar": 1491.0,
            "Apr": 1940.0,
            "May": 1529.0,
            "Jun": 1426.0,
            "Jul": 1536.0,
            "Aug": 1121.0,
            "Sep": 1495.0,
            "Oct": 1337.0,
            "Nov": 525.0,
            "Dec": 1508.0
        },
        "categories": [
            "BKS"
        ]
    },
    {
        "name": "Andrew Martin",
        "region": "Central",
        "total_sales": 16051.0,
        "monthly_breakdown": {
            "Jan": 959.0,
            "Feb": 797.0,
            "Mar": 1444.0,
            "Apr": 1970.0,
            "May": 1674.0,
            "Jun": 1305.0,
            "Jul": 912.0,
            "Aug": 517.0,
            "Sep": 1268.0,
            "Oct": 1941.0,
            "Nov": 1651.0,
            "Dec": 1613.0
        },
        "categories": [
            "ELE",
            "HOM",
            "BKS",
            "FUR"
        ]
    },
    {
        "name": "Spencer Merritt",
        "region": "West",
        "total_sales": 16302.0,
        "monthly_breakdown": {
            "Jan": 986.0,
            "Feb": 1134.0,
            "Mar": 1492.0,
            "Apr": 1193.0,
            "May": 659.0,
            "Jun": 1683.0,
            "Jul": 966.0,
            "Aug": 1701.0,
            "Sep": 1744.0,
            "Oct": 1294.0,
            "Nov": 1554.0,
            "Dec": 1896.0
        },
        "categories": [
            "FUR"
        ]
    },
    {
        "name": "William Rose",
        "region": "North",
        "total_sales": 15690.0,
        "monthly_breakdown": {
            "Jan": 1433.0,
            "Feb": 1768.0,
            "Mar": 501.0,
            "Apr": 662.0,
            "May": 1672.0,
            "Jun": 1116.0,
            "Jul": 1366.0,
            "Aug": 976.0,
            "Sep": 1155.0,
            "Oct": 1999.0,
            "Nov": 1815.0,
            "Dec": 1227.0
        },
        "categories": [
            "AUT",
            "CLT",
            "ELE"
        ]
    },
    {
        "name": "Shawn Torres",
        "region": "North",
        "total_sales": 18316.0,
        "monthly_breakdown": {
            "Jan": 1900.0,
            "Feb": 1877.0,
            "Mar": 1564.0,
            "Apr": 1349.0,
            "May": 1261.0,
            "Jun": 1117.0,
            "Jul": 1581.0,
            "Aug": 1817.0,
            "Sep": 1057.0,
            "Oct": 1792.0,
            "Nov": 1019.0,
            "Dec": 1982.0
        },
        "categories": [
            "BKS",
            "HOM",
            "SPR"
        ]
    },
    {
        "name": "John Mays",
        "region": "North",
        "total_sales": 18266.0,
        "monthly_breakdown": {
            "Jan": 1815.0,
            "Feb": 1951.0,
            "Mar": 1362.0,
            "Apr": 1580.0,
            "May": 1511.0,
            "Jun": 1953.0,
            "Jul": 1817.0,
            "Aug": 1081.0,
            "Sep": 1049.0,
            "Oct": 1318.0,
            "Nov": 1462.0,
            "Dec": 1367.0
        },
        "categories": [
            "SPR",
            "BKS"
        ]
    },
    {
        "name": "Melissa Matthews",
        "region": "West",
        "total_sales": 16551.0,
        "monthly_breakdown": {
            "Jan": 796.0,
            "Feb": 1688.0,
            "Mar": 1542.0,
            "Apr": 1286.0,
            "May": 1923.0,
            "Jun": 567.0,
            "Jul": 1776.0,
            "Aug": 741.0,
            "Sep": 1654.0,
            "Oct": 1822.0,
            "Nov": 1144.0,
            "Dec": 1612.0
        },
        "categories": [
            "ELE",
            "SPR",
            "AUT",
            "CLT"
        ]
    },
    {
        "name": "Amanda Miller",
        "region": "North",
        "total_sales": 14697.0,
        "monthly_breakdown": {
            "Jan": 1016.0,
            "Feb": 558.0,
            "Mar": 1598.0,
            "Apr": 1517.0,
            "May": 1259.0,
            "Jun": 1247.0,
            "Jul": 952.0,
            "Aug": 1544.0,
            "Sep": 528.0,
            "Oct": 1910.0,
            "Nov": 1884.0,
            "Dec": 684.0
        },
        "categories": [
            "HOM"
        ]
    },
    {
        "name": "Ralph Moody",
        "region": "South",
        "total_sales": 12513.0,
        "monthly_breakdown": {
            "Jan": 930.0,
            "Feb": 927.0,
            "Mar": 1127.0,
            "Apr": 1242.0,
            "May": 728.0,
            "Jun": 992.0,
            "Jul": 767.0,
            "Aug": 1264.0,
            "Sep": 749.0,
            "Oct": 1074.0,
            "Nov": 1701.0,
            "Dec": 1012.0
        },
        "categories": [
            "HOM",
            "CLT",
            "FUR"
        ]
    },
    {
        "name": "Javier Silva",
        "region": "North",
        "total_sales": 15383.0,
        "monthly_breakdown": {
            "Jan": 577.0,
            "Feb": 1539.0,
            "Mar": 1218.0,
            "Apr": 1939.0,
            "May": 953.0,
            "Jun": 1630.0,
            "Jul": 1409.0,
            "Aug": 1405.0,
            "Sep": 1005.0,
            "Oct": 1745.0,
            "Nov": 884.0,
            "Dec": 1079.0
        },
        "categories": [
            "HOM",
            "SPR",
            "FUR",
            "BKS"
        ]
    },
    {
        "name": "Lisa Hahn",
        "region": "North",
        "total_sales": 18325.0,
        "monthly_breakdown": {
            "Jan": 1320.0,
            "Feb": 1927.0,
            "Mar": 1944.0,
            "Apr": 1569.0,
            "May": 734.0,
            "Jun": 1951.0,
            "Jul": 1647.0,
            "Aug": 937.0,
            "Sep": 1960.0,
            "Oct": 1040.0,
            "Nov": 1802.0,
            "Dec": 1494.0
        },
        "categories": [
            "BKS",
            "HOM"
        ]
    },
    {
        "name": "Michael Singh",
        "region": "Central",
        "total_sales": 12768.0,
        "monthly_breakdown": {
            "Jan": 1238.0,
            "Feb": 684.0,
            "Mar": 1021.0,
            "Apr": 669.0,
            "May": 1966.0,
            "Jun": 650.0,
            "Jul": 1045.0,
            "Aug": 1175.0,
            "Sep": 1198.0,
            "Oct": 896.0,
            "Nov": 1314.0,
            "Dec": 912.0
        },
        "categories": [
            "BKS",
            "TOY",
            "HOM",
            "SPR",
            "ELE"
        ]
    },
    {
        "name": "Jeffrey Stephens",
        "region": "Central",
        "total_sales": 16982.0,
        "monthly_breakdown": {
            "Jan": 1180.0,
            "Feb": 1661.0,
            "Mar": 1925.0,
            "Apr": 1871.0,
            "May": 1568.0,
            "Jun": 1613.0,
            "Jul": 877.0,
            "Aug": 1427.0,
            "Sep": 1294.0,
            "Oct": 840.0,
            "Nov": 1271.0,
            "Dec": 1455.0
        },
        "categories": [
            "FUR"
        ]
    },
    {
        "name": "Dr. Amy Payne",
        "region": "South",
        "total_sales": 13782.0,
        "monthly_breakdown": {
            "Jan": 668.0,
            "Feb": 538.0,
            "Mar": 1791.0,
            "Apr": 628.0,
            "May": 1946.0,
            "Jun": 858.0,
            "Jul": 1446.0,
            "Aug": 789.0,
            "Sep": 1233.0,
            "Oct": 976.0,
            "Nov": 1873.0,
            "Dec": 1036.0
        },
        "categories": [
            "TOY",
            "SPR",
            "ELE"
        ]
    },
    {
        "name": "Steven Roy",
        "region": "West",
        "total_sales": 14988.0,
        "monthly_breakdown": {
            "Jan": 1481.0,
            "Feb": 1071.0,
            "Mar": 751.0,
            "Apr": 1751.0,
            "May": 1255.0,
            "Jun": 1660.0,
            "Jul": 1604.0,
            "Aug": 957.0,
            "Sep": 896.0,
            "Oct": 1411.0,
            "Nov": 1296.0,
            "Dec": 855.0
        },
        "categories": [
            "AUT",
            "BKS",
            "FUR",
            "SPR"
        ]
    },
    {
        "name": "Monica Sims",
        "region": "North",
        "total_sales": 16026.0,
        "monthly_breakdown": {
            "Jan": 1229.0,
            "Feb": 1993.0,
            "Mar": 1860.0,
            "Apr": 1640.0,
            "May": 1067.0,
            "Jun": 639.0,
            "Jul": 1401.0,
            "Aug": 1886.0,
            "Sep": 808.0,
            "Oct": 1149.0,
            "Nov": 1602.0,
            "Dec": 752.0
        },
        "categories": [
            "BKS",
            "CLT"
        ]
    },
    {
        "name": "Robert Barnes",
        "region": "North",
        "total_sales": 14587.0,
        "monthly_breakdown": {
            "Jan": 518.0,
            "Feb": 854.0,
            "Mar": 1782.0,
            "Apr": 939.0,
            "May": 1701.0,
            "Jun": 1569.0,
            "Jul": 1204.0,
            "Aug": 1997.0,
            "Sep": 1321.0,
            "Oct": 824.0,
            "Nov": 1250.0,
            "Dec": 628.0
        },
        "categories": [
            "TOY",
            "FUR",
            "CLT"
        ]
    },
    {
        "name": "Dawn Peterson",
        "region": "South",
        "total_sales": 14118.0,
        "monthly_breakdown": {
            "Jan": 1454.0,
            "Feb": 707.0,
            "Mar": 558.0,
            "Apr": 1687.0,
            "May": 1025.0,
            "Jun": 592.0,
            "Jul": 1560.0,
            "Aug": 1027.0,
            "Sep": 1769.0,
            "Oct": 889.0,
            "Nov": 1618.0,
            "Dec": 1232.0
        },
        "categories": [
            "TOY"
        ]
    },
    {
        "name": "Helen Berry",
        "region": "North",
        "total_sales": 14268.0,
        "monthly_breakdown": {
            "Jan": 1427.0,
            "Feb": 1311.0,
            "Mar": 1084.0,
            "Apr": 1832.0,
            "May": 559.0,
            "Jun": 1818.0,
            "Jul": 1735.0,
            "Aug": 1146.0,
            "Sep": 517.0,
            "Oct": 702.0,
            "Nov": 1296.0,
            "Dec": 841.0
        },
        "categories": [
            "AUT",
            "HOM"
        ]
    },
    {
        "name": "Robert Beard",
        "region": "Central",
        "total_sales": 14336.0,
        "monthly_breakdown": {
            "Jan": 1567.0,
            "Feb": 1111.0,
            "Mar": 996.0,
            "Apr": 1056.0,
            "May": 1889.0,
            "Jun": 1579.0,
            "Jul": 1882.0,
            "Aug": 617.0,
            "Sep": 742.0,
            "Oct": 1328.0,
            "Nov": 632.0,
            "Dec": 937.0
        },
        "categories": [
            "TOY",
            "FUR",
            "CLT",
            "SPR"
        ]
    },
    {
        "name": "Dr. Joseph Strickland DVM",
        "region": "North",
        "total_sales": 16523.0,
        "monthly_breakdown": {
            "Jan": 1641.0,
            "Feb": 1924.0,
            "Mar": 1441.0,
            "Apr": 1916.0,
            "May": 1125.0,
            "Jun": 1709.0,
            "Jul": 979.0,
            "Aug": 813.0,
            "Sep": 1123.0,
            "Oct": 795.0,
            "Nov": 1740.0,
            "Dec": 1317.0
        },
        "categories": [
            "TOY",
            "HOM"
        ]
    },
    {
        "name": "Phyllis Morrison DDS",
        "region": "West",
        "total_sales": 17280.0,
        "monthly_breakdown": {
            "Jan": 949.0,
            "Feb": 1703.0,
            "Mar": 1610.0,
            "Apr": 1731.0,
            "May": 1718.0,
            "Jun": 1226.0,
            "Jul": 1069.0,
            "Aug": 1826.0,
            "Sep": 1768.0,
            "Oct": 768.0,
            "Nov": 1230.0,
            "Dec": 1682.0
        },
        "categories": [
            "TOY",
            "ELE",
            "BKS"
        ]
    },
    {
        "name": "Jeff Mccullough",
        "region": "South",
        "total_sales": 14591.0,
        "monthly_breakdown": {
            "Jan": 1838.0,
            "Feb": 604.0,
            "Mar": 1830.0,
            "Apr": 1243.0,
            "May": 1187.0,
            "Jun": 1106.0,
            "Jul": 552.0,
            "Aug": 510.0,
            "Sep": 1966.0,
            "Oct": 1355.0,
            "Nov": 1319.0,
            "Dec": 1081.0
        },
        "categories": [
            "BKS"
        ]
    },
    {
        "name": "Kelly Benson",
        "region": "South",
        "total_sales": 12766.0,
        "monthly_breakdown": {
            "Jan": 722.0,
            "Feb": 560.0,
            "Mar": 1869.0,
            "Apr": 1450.0,
            "May": 706.0,
            "Jun": 1864.0,
            "Jul": 806.0,
            "Aug": 1551.0,
            "Sep": 920.0,
            "Oct": 865.0,
            "Nov": 642.0,
            "Dec": 811.0
        },
        "categories": [
            "AUT"
        ]
    },
    {
        "name": "Kristin Brown",
        "region": "Central",
        "total_sales": 15361.0,
        "monthly_breakdown": {
            "Jan": 972.0,
            "Feb": 1175.0,
            "Mar": 1772.0,
            "Apr": 1336.0,
            "May": 587.0,
            "Jun": 1413.0,
            "Jul": 1002.0,
            "Aug": 1304.0,
            "Sep": 1548.0,
            "Oct": 1877.0,
            "Nov": 930.0,
            "Dec": 1445.0
        },
        "categories": [
            "FUR",
            "HOM"
        ]
    },
    {
        "name": "Alan Downs",
        "region": "West",
        "total_sales": 14012.0,
        "monthly_breakdown": {
            "Jan": 1081.0,
            "Feb": 1647.0,
            "Mar": 828.0,
            "Apr": 1114.0,
            "May": 1597.0,
            "Jun": 1021.0,
            "Jul": 739.0,
            "Aug": 1248.0,
            "Sep": 1678.0,
            "Oct": 1211.0,
            "Nov": 728.0,
            "Dec": 1120.0
        },
        "categories": [
            "BKS",
            "AUT",
            "TOY",
            "ELE"
        ]
    },
    {
        "name": "Joshua Mosley",
        "region": "East",
        "total_sales": 15186.0,
        "monthly_breakdown": {
            "Jan": 659.0,
            "Feb": 1974.0,
            "Mar": 595.0,
            "Apr": 1655.0,
            "May": 741.0,
            "Jun": 1665.0,
            "Jul": 1376.0,
            "Aug": 1748.0,
            "Sep": 794.0,
            "Oct": 777.0,
            "Nov": 1884.0,
            "Dec": 1318.0
        },
        "categories": [
            "ELE",
            "FUR"
        ]
    },
    {
        "name": "Timothy Bailey",
        "region": "Central",
        "total_sales": 16185.0,
        "monthly_breakdown": {
            "Jan": 1917.0,
            "Feb": 561.0,
            "Mar": 967.0,
            "Apr": 1860.0,
            "May": 1645.0,
            "Jun": 1617.0,
            "Jul": 1046.0,
            "Aug": 1023.0,
            "Sep": 1315.0,
            "Oct": 764.0,
            "Nov": 1807.0,
            "Dec": 1663.0
        },
        "categories": [
            "ELE",
            "CLT",
            "TOY",
            "BKS"
        ]
    },
    {
        "name": "David Brown",
        "region": "South",
        "total_sales": 15882.0,
        "monthly_breakdown": {
            "Jan": 1950.0,
            "Feb": 1211.0,
            "Mar": 1491.0,
            "Apr": 1120.0,
            "May": 1177.0,
            "Jun": 1285.0,
            "Jul": 1799.0,
            "Aug": 533.0,
            "Sep": 722.0,
            "Oct": 935.0,
            "Nov": 1688.0,
            "Dec": 1971.0
        },
        "categories": [
            "ELE",
            "AUT",
            "FUR",
            "SPR",
            "CLT"
        ]
    },
    {
        "name": "Brent Robinson",
        "region": "North",
        "total_sales": 17602.0,
        "monthly_breakdown": {
            "Jan": 1951.0,
            "Feb": 825.0,
            "Mar": 1485.0,
            "Apr": 1114.0,
            "May": 1955.0,
            "Jun": 644.0,
            "Jul": 1557.0,
            "Aug": 940.0,
            "Sep": 1852.0,
            "Oct": 1896.0,
            "Nov": 1427.0,
            "Dec": 1956.0
        },
        "categories": [
            "ELE",
            "AUT",
            "HOM",
            "FUR",
            "CLT"
        ]
    },
    {
        "name": "Richard Taylor",
        "region": "North",
        "total_sales": 15095.0,
        "monthly_breakdown": {
            "Jan": 1033.0,
            "Feb": 1609.0,
            "Mar": 1346.0,
            "Apr": 1060.0,
            "May": 1227.0,
            "Jun": 1586.0,
            "Jul": 1968.0,
            "Aug": 1122.0,
            "Sep": 985.0,
            "Oct": 1289.0,
            "Nov": 534.0,
            "Dec": 1336.0
        },
        "categories": [
            "BKS"
        ]
    },
    {
        "name": "Larry Davis",
        "region": "Central",
        "total_sales": 16370.0,
        "monthly_breakdown": {
            "Jan": 1366.0,
            "Feb": 1621.0,
            "Mar": 1345.0,
            "Apr": 1801.0,
            "May": 1571.0,
            "Jun": 658.0,
            "Jul": 1250.0,
            "Aug": 1902.0,
            "Sep": 873.0,
            "Oct": 534.0,
            "Nov": 1568.0,
            "Dec": 1881.0
        },
        "categories": [
            "AUT",
            "CLT",
            "ELE"
        ]
    },
    {
        "name": "Michael Bailey",
        "region": "Central",
        "total_sales": 13458.0,
        "monthly_breakdown": {
            "Jan": 665.0,
            "Feb": 1677.0,
            "Mar": 924.0,
            "Apr": 1402.0,
            "May": 978.0,
            "Jun": 623.0,
            "Jul": 790.0,
            "Aug": 1685.0,
            "Sep": 1539.0,
            "Oct": 627.0,
            "Nov": 1618.0,
            "Dec": 930.0
        },
        "categories": [
            "BKS",
            "AUT"
        ]
    },
    {
        "name": "Sandra Moore",
        "region": "West",
        "total_sales": 13877.0,
        "monthly_breakdown": {
            "Jan": 1318.0,
            "Feb": 1711.0,
            "Mar": 824.0,
            "Apr": 1402.0,
            "May": 1357.0,
            "Jun": 1614.0,
            "Jul": 672.0,
            "Aug": 1006.0,
            "Sep": 658.0,
            "Oct": 521.0,
            "Nov": 1079.0,
            "Dec": 1715.0
        },
        "categories": [
            "FUR"
        ]
    },
    {
        "name": "Dennis Newton",
        "region": "Central",
        "total_sales": 15245.0,
        "monthly_breakdown": {
            "Jan": 615.0,
            "Feb": 999.0,
            "Mar": 555.0,
            "Apr": 1475.0,
            "May": 1407.0,
            "Jun": 1730.0,
            "Jul": 1837.0,
            "Aug": 1593.0,
            "Sep": 990.0,
            "Oct": 1528.0,
            "Nov": 975.0,
            "Dec": 1541.0
        },
        "categories": [
            "BKS",
            "CLT",
            "SPR"
        ]
    },
    {
        "name": "Cesar Wheeler",
        "region": "West",
        "total_sales": 13463.0,
        "monthly_breakdown": {
            "Jan": 515.0,
            "Feb": 1164.0,
            "Mar": 1242.0,
            "Apr": 656.0,
            "May": 644.0,
            "Jun": 1909.0,
            "Jul": 787.0,
            "Aug": 935.0,
            "Sep": 1233.0,
            "Oct": 1871.0,
            "Nov": 1947.0,
            "Dec": 560.0
        },
        "categories": [
            "ELE"
        ]
    },
    {
        "name": "Blake Case",
        "region": "South",
        "total_sales": 16704.0,
        "monthly_breakdown": {
            "Jan": 1707.0,
            "Feb": 948.0,
            "Mar": 1646.0,
            "Apr": 957.0,
            "May": 784.0,
            "Jun": 1669.0,
            "Jul": 1811.0,
            "Aug": 1181.0,
            "Sep": 1730.0,
            "Oct": 1929.0,
            "Nov": 551.0,
            "Dec": 1791.0
        },
        "categories": [
            "FUR",
            "BKS",
            "CLT"
        ]
    },
    {
        "name": "Valerie Davis",
        "region": "North",
        "total_sales": 16043.0,
        "monthly_breakdown": {
            "Jan": 1063.0,
            "Feb": 1507.0,
            "Mar": 1562.0,
            "Apr": 1562.0,
            "May": 1502.0,
            "Jun": 790.0,
            "Jul": 819.0,
            "Aug": 1448.0,
            "Sep": 1852.0,
            "Oct": 943.0,
            "Nov": 1999.0,
            "Dec": 996.0
        },
        "categories": [
            "SPR"
        ]
    },
    {
        "name": "Patricia Torres",
        "region": "West",
        "total_sales": 14748.0,
        "monthly_breakdown": {
            "Jan": 1985.0,
            "Feb": 1106.0,
            "Mar": 913.0,
            "Apr": 1062.0,
            "May": 593.0,
            "Jun": 1626.0,
            "Jul": 1541.0,
            "Aug": 588.0,
            "Sep": 1356.0,
            "Oct": 1931.0,
            "Nov": 743.0,
            "Dec": 1304.0
        },
        "categories": [
            "SPR",
            "BKS",
            "CLT",
            "ELE",
            "AUT"
        ]
    },
    {
        "name": "Mrs. Amber Kelly",
        "region": "North",
        "total_sales": 15802.0,
        "monthly_breakdown": {
            "Jan": 856.0,
            "Feb": 1717.0,
            "Mar": 1320.0,
            "Apr": 1329.0,
            "May": 1472.0,
            "Jun": 635.0,
            "Jul": 1983.0,
            "Aug": 1210.0,
            "Sep": 1457.0,
            "Oct": 1182.0,
            "Nov": 807.0,
            "Dec": 1834.0
        },
        "categories": [
            "HOM"
        ]
    },
    {
        "name": "William Lawrence",
        "region": "South",
        "total_sales": 15429.0,
        "monthly_breakdown": {
            "Jan": 1788.0,
            "Feb": 990.0,
            "Mar": 1584.0,
            "Apr": 1445.0,
            "May": 1877.0,
            "Jun": 550.0,
            "Jul": 1198.0,
            "Aug": 1783.0,
            "Sep": 841.0,
            "Oct": 1096.0,
            "Nov": 564.0,
            "Dec": 1713.0
        },
        "categories": [
            "CLT",
            "BKS",
            "SPR",
            "AUT",
            "TOY"
        ]
    },
    {
        "name": "Lori Brandt",
        "region": "Central",
        "total_sales": 14937.0,
        "monthly_breakdown": {
            "Jan": 1228.0,
            "Feb": 829.0,
            "Mar": 795.0,
            "Apr": 1997.0,
            "May": 672.0,
            "Jun": 1954.0,
            "Jul": 715.0,
            "Aug": 1338.0,
            "Sep": 1593.0,
            "Oct": 984.0,
            "Nov": 1912.0,
            "Dec": 920.0
        },
        "categories": [
            "AUT",
            "SPR",
            "HOM"
        ]
    },
    {
        "name": "Sherri Garcia",
        "region": "West",
        "total_sales": 15982.0,
        "monthly_breakdown": {
            "Jan": 1740.0,
            "Feb": 1526.0,
            "Mar": 1777.0,
            "Apr": 1593.0,
            "May": 1395.0,
            "Jun": 1131.0,
            "Jul": 1032.0,
            "Aug": 1451.0,
            "Sep": 1659.0,
            "Oct": 631.0,
            "Nov": 1398.0,
            "Dec": 649.0
        },
        "categories": [
            "CLT"
        ]
    },
    {
        "name": "Lori Nguyen",
        "region": "East",
        "total_sales": 14556.0,
        "monthly_breakdown": {
            "Jan": 806.0,
            "Feb": 797.0,
            "Mar": 669.0,
            "Apr": 893.0,
            "May": 753.0,
            "Jun": 1736.0,
            "Jul": 1829.0,
            "Aug": 1499.0,
            "Sep": 1162.0,
            "Oct": 742.0,
            "Nov": 1955.0,
            "Dec": 1715.0
        },
        "categories": [
            "SPR",
            "TOY"
        ]
    },
    {
        "name": "Donald Saunders",
        "region": "South",
        "total_sales": 12064.0,
        "monthly_breakdown": {
            "Jan": 916.0,
            "Feb": 1087.0,
            "Mar": 571.0,
            "Apr": 607.0,
            "May": 800.0,
            "Jun": 1072.0,
            "Jul": 1347.0,
            "Aug": 1569.0,
            "Sep": 1188.0,
            "Oct": 1260.0,
            "Nov": 904.0,
            "Dec": 743.0
        },
        "categories": [
            "HOM",
            "CLT",
            "TOY",
            "ELE",
            "BKS"
        ]
    },
    {
        "name": "Jill Rowe",
        "region": "Central",
        "total_sales": 16310.0,
        "monthly_breakdown": {
            "Jan": 1833.0,
            "Feb": 1955.0,
            "Mar": 684.0,
            "Apr": 1863.0,
            "May": 1590.0,
            "Jun": 1766.0,
            "Jul": 1001.0,
            "Aug": 588.0,
            "Sep": 1022.0,
            "Oct": 1617.0,
            "Nov": 1508.0,
            "Dec": 883.0
        },
        "categories": [
            "BKS",
            "CLT",
            "FUR",
            "HOM"
        ]
    },
    {
        "name": "Caleb Wilson",
        "region": "South",
        "total_sales": 14417.0,
        "monthly_breakdown": {
            "Jan": 621.0,
            "Feb": 1398.0,
            "Mar": 1823.0,
            "Apr": 1211.0,
            "May": 1110.0,
            "Jun": 1117.0,
            "Jul": 1784.0,
            "Aug": 1193.0,
            "Sep": 1037.0,
            "Oct": 917.0,
            "Nov": 983.0,
            "Dec": 1223.0
        },
        "categories": [
            "TOY",
            "HOM",
            "AUT",
            "ELE",
            "FUR"
        ]
    },
    {
        "name": "Jonathan Webb",
        "region": "North",
        "total_sales": 13667.0,
        "monthly_breakdown": {
            "Jan": 1319.0,
            "Feb": 1047.0,
            "Mar": 1425.0,
            "Apr": 590.0,
            "May": 1582.0,
            "Jun": 1966.0,
            "Jul": 1610.0,
            "Aug": 802.0,
            "Sep": 512.0,
            "Oct": 1072.0,
            "Nov": 969.0,
            "Dec": 773.0
        },
        "categories": [
            "TOY",
            "HOM",
            "FUR",
            "AUT",
            "ELE"
        ]
    },
    {
        "name": "Lori Harris",
        "region": "North",
        "total_sales": 15848.0,
        "monthly_breakdown": {
            "Jan": 1059.0,
            "Feb": 1999.0,
            "Mar": 1370.0,
            "Apr": 601.0,
            "May": 988.0,
            "Jun": 1224.0,
            "Jul": 513.0,
            "Aug": 1773.0,
            "Sep": 1785.0,
            "Oct": 1883.0,
            "Nov": 810.0,
            "Dec": 1843.0
        },
        "categories": [
            "ELE",
            "CLT"
        ]
    },
    {
        "name": "Gina Suarez",
        "region": "East",
        "total_sales": 15981.0,
        "monthly_breakdown": {
            "Jan": 940.0,
            "Feb": 788.0,
            "Mar": 750.0,
            "Apr": 1798.0,
            "May": 1788.0,
            "Jun": 1286.0,
            "Jul": 629.0,
            "Aug": 1729.0,
            "Sep": 1813.0,
            "Oct": 1579.0,
            "Nov": 1721.0,
            "Dec": 1160.0
        },
        "categories": [
            "SPR",
            "BKS",
            "TOY"
        ]
    },
    {
        "name": "Wesley Davis",
        "region": "East",
        "total_sales": 18329.0,
        "monthly_breakdown": {
            "Jan": 911.0,
            "Feb": 1567.0,
            "Mar": 1039.0,
            "Apr": 1922.0,
            "May": 1660.0,
            "Jun": 1992.0,
            "Jul": 1573.0,
            "Aug": 1758.0,
            "Sep": 1391.0,
            "Oct": 1521.0,
            "Nov": 1577.0,
            "Dec": 1418.0
        },
        "categories": [
            "ELE",
            "TOY",
            "SPR",
            "BKS",
            "FUR"
        ]
    },
    {
        "name": "Richard Davis",
        "region": "East",
        "total_sales": 14113.0,
        "monthly_breakdown": {
            "Jan": 1418.0,
            "Feb": 546.0,
            "Mar": 1220.0,
            "Apr": 1026.0,
            "May": 809.0,
            "Jun": 1434.0,
            "Jul": 973.0,
            "Aug": 1780.0,
            "Sep": 1113.0,
            "Oct": 1794.0,
            "Nov": 708.0,
            "Dec": 1292.0
        },
        "categories": [
            "CLT",
            "ELE",
            "HOM",
            "AUT",
            "BKS"
        ]
    },
    {
        "name": "Robert Martinez",
        "region": "South",
        "total_sales": 16043.0,
        "monthly_breakdown": {
            "Jan": 639.0,
            "Feb": 848.0,
            "Mar": 1371.0,
            "Apr": 1913.0,
            "May": 1677.0,
            "Jun": 1682.0,
            "Jul": 1846.0,
            "Aug": 1053.0,
            "Sep": 857.0,
            "Oct": 1387.0,
            "Nov": 992.0,
            "Dec": 1778.0
        },
        "categories": [
            "HOM",
            "BKS"
        ]
    },
    {
        "name": "Gary Jimenez",
        "region": "South",
        "total_sales": 15238.0,
        "monthly_breakdown": {
            "Jan": 697.0,
            "Feb": 1186.0,
            "Mar": 1135.0,
            "Apr": 1297.0,
            "May": 919.0,
            "Jun": 660.0,
            "Jul": 1379.0,
            "Aug": 1634.0,
            "Sep": 1565.0,
            "Oct": 1945.0,
            "Nov": 1640.0,
            "Dec": 1181.0
        },
        "categories": [
            "AUT",
            "CLT",
            "ELE"
        ]
    },
    {
        "name": "Frank Rojas",
        "region": "Central",
        "total_sales": 18229.0,
        "monthly_breakdown": {
            "Jan": 1693.0,
            "Feb": 764.0,
            "Mar": 1969.0,
            "Apr": 1831.0,
            "May": 1096.0,
            "Jun": 1140.0,
            "Jul": 1696.0,
            "Aug": 1531.0,
            "Sep": 1845.0,
            "Oct": 838.0,
            "Nov": 1905.0,
            "Dec": 1921.0
        },
        "categories": [
            "ELE",
            "FUR",
            "AUT",
            "TOY",
            "BKS"
        ]
    },
    {
        "name": "Shelley Rogers",
        "region": "South",
        "total_sales": 17384.0,
        "monthly_breakdown": {
            "Jan": 1543.0,
            "Feb": 1777.0,
            "Mar": 1117.0,
            "Apr": 1379.0,
            "May": 1913.0,
            "Jun": 1596.0,
            "Jul": 1937.0,
            "Aug": 1339.0,
            "Sep": 1319.0,
            "Oct": 954.0,
            "Nov": 790.0,
            "Dec": 1720.0
        },
        "categories": [
            "FUR",
            "TOY",
            "SPR",
            "CLT"
        ]
    },
    {
        "name": "Gregory Thomas",
        "region": "Central",
        "total_sales": 15194.0,
        "monthly_breakdown": {
            "Jan": 826.0,
            "Feb": 925.0,
            "Mar": 1570.0,
            "Apr": 1155.0,
            "May": 791.0,
            "Jun": 820.0,
            "Jul": 1844.0,
            "Aug": 1175.0,
            "Sep": 1311.0,
            "Oct": 1778.0,
            "Nov": 1106.0,
            "Dec": 1893.0
        },
        "categories": [
            "CLT",
            "ELE",
            "AUT"
        ]
    },
    {
        "name": "Darrell Smith",
        "region": "East",
        "total_sales": 14439.0,
        "monthly_breakdown": {
            "Jan": 1349.0,
            "Feb": 1512.0,
            "Mar": 896.0,
            "Apr": 924.0,
            "May": 815.0,
            "Jun": 1519.0,
            "Jul": 1509.0,
            "Aug": 1384.0,
            "Sep": 834.0,
            "Oct": 1544.0,
            "Nov": 1096.0,
            "Dec": 1057.0
        },
        "categories": [
            "ELE",
            "HOM",
            "AUT"
        ]
    },
    {
        "name": "Melissa Evans",
        "region": "West",
        "total_sales": 13139.0,
        "monthly_breakdown": {
            "Jan": 1363.0,
            "Feb": 1472.0,
            "Mar": 1595.0,
            "Apr": 665.0,
            "May": 1131.0,
            "Jun": 1142.0,
            "Jul": 1155.0,
            "Aug": 906.0,
            "Sep": 646.0,
            "Oct": 1524.0,
            "Nov": 563.0,
            "Dec": 977.0
        },
        "categories": [
            "SPR"
        ]
    },
    {
        "name": "Kyle Bishop",
        "region": "West",
        "total_sales": 14666.0,
        "monthly_breakdown": {
            "Jan": 1566.0,
            "Feb": 642.0,
            "Mar": 1533.0,
            "Apr": 959.0,
            "May": 1553.0,
            "Jun": 775.0,
            "Jul": 1319.0,
            "Aug": 1758.0,
            "Sep": 509.0,
            "Oct": 1562.0,
            "Nov": 945.0,
            "Dec": 1545.0
        },
        "categories": [
            "HOM",
            "SPR",
            "TOY",
            "AUT"
        ]
    },
    {
        "name": "Mr. Kenneth Wiley",
        "region": "West",
        "total_sales": 15575.0,
        "monthly_breakdown": {
            "Jan": 1785.0,
            "Feb": 1100.0,
            "Mar": 1779.0,
            "Apr": 1651.0,
            "May": 561.0,
            "Jun": 1886.0,
            "Jul": 864.0,
            "Aug": 1797.0,
            "Sep": 1013.0,
            "Oct": 1603.0,
            "Nov": 937.0,
            "Dec": 599.0
        },
        "categories": [
            "CLT",
            "AUT",
            "ELE"
        ]
    },
    {
        "name": "Luis Berry",
        "region": "Central",
        "total_sales": 13257.0,
        "monthly_breakdown": {
            "Jan": 886.0,
            "Feb": 1122.0,
            "Mar": 1458.0,
            "Apr": 1397.0,
            "May": 801.0,
            "Jun": 1970.0,
            "Jul": 1686.0,
            "Aug": 966.0,
            "Sep": 825.0,
            "Oct": 803.0,
            "Nov": 809.0,
            "Dec": 534.0
        },
        "categories": [
            "BKS",
            "AUT"
        ]
    },
    {
        "name": "Erin Jones",
        "region": "North",
        "total_sales": 12642.0,
        "monthly_breakdown": {
            "Jan": 1079.0,
            "Feb": 915.0,
            "Mar": 588.0,
            "Apr": 1027.0,
            "May": 1248.0,
            "Jun": 1528.0,
            "Jul": 889.0,
            "Aug": 1548.0,
            "Sep": 1424.0,
            "Oct": 504.0,
            "Nov": 1267.0,
            "Dec": 625.0
        },
        "categories": [
            "AUT",
            "BKS"
        ]
    },
    {
        "name": "Gina Decker",
        "region": "South",
        "total_sales": 16953.0,
        "monthly_breakdown": {
            "Jan": 1699.0,
            "Feb": 1665.0,
            "Mar": 1832.0,
            "Apr": 817.0,
            "May": 1061.0,
            "Jun": 1531.0,
            "Jul": 1452.0,
            "Aug": 1587.0,
            "Sep": 963.0,
            "Oct": 1886.0,
            "Nov": 984.0,
            "Dec": 1476.0
        },
        "categories": [
            "ELE"
        ]
    },
    {
        "name": "Kevin Baker",
        "region": "West",
        "total_sales": 13450.0,
        "monthly_breakdown": {
            "Jan": 907.0,
            "Feb": 1781.0,
            "Mar": 831.0,
            "Apr": 764.0,
            "May": 976.0,
            "Jun": 1526.0,
            "Jul": 558.0,
            "Aug": 508.0,
            "Sep": 941.0,
            "Oct": 1048.0,
            "Nov": 1615.0,
            "Dec": 1995.0
        },
        "categories": [
            "TOY",
            "FUR",
            "CLT",
            "ELE",
            "AUT"
        ]
    },
    {
        "name": "Caitlin Cline",
        "region": "East",
        "total_sales": 15987.0,
        "monthly_breakdown": {
            "Jan": 1709.0,
            "Feb": 1530.0,
            "Mar": 1974.0,
            "Apr": 1208.0,
            "May": 557.0,
            "Jun": 1876.0,
            "Jul": 607.0,
            "Aug": 1347.0,
            "Sep": 1460.0,
            "Oct": 1414.0,
            "Nov": 898.0,
            "Dec": 1407.0
        },
        "categories": [
            "AUT",
            "HOM",
            "TOY",
            "ELE"
        ]
    },
    {
        "name": "Stacy Williams",
        "region": "East",
        "total_sales": 17277.0,
        "monthly_breakdown": {
            "Jan": 1116.0,
            "Feb": 1211.0,
            "Mar": 1776.0,
            "Apr": 1297.0,
            "May": 1575.0,
            "Jun": 1839.0,
            "Jul": 1920.0,
            "Aug": 914.0,
            "Sep": 1983.0,
            "Oct": 1728.0,
            "Nov": 1216.0,
            "Dec": 702.0
        },
        "categories": [
            "AUT",
            "ELE",
            "SPR"
        ]
    },
    {
        "name": "Brandon Hansen",
        "region": "East",
        "total_sales": 17157.0,
        "monthly_breakdown": {
            "Jan": 955.0,
            "Feb": 1925.0,
            "Mar": 1020.0,
            "Apr": 1532.0,
            "May": 1394.0,
            "Jun": 1449.0,
            "Jul": 1922.0,
            "Aug": 1918.0,
            "Sep": 1694.0,
            "Oct": 955.0,
            "Nov": 1392.0,
            "Dec": 1001.0
        },
        "categories": [
            "ELE",
            "CLT",
            "AUT",
            "HOM"
        ]
    },
    {
        "name": "Victoria Richardson",
        "region": "Central",
        "total_sales": 17344.0,
        "monthly_breakdown": {
            "Jan": 562.0,
            "Feb": 1887.0,
            "Mar": 1948.0,
            "Apr": 1581.0,
            "May": 1662.0,
            "Jun": 1470.0,
            "Jul": 1226.0,
            "Aug": 518.0,
            "Sep": 1552.0,
            "Oct": 1805.0,
            "Nov": 1851.0,
            "Dec": 1282.0
        },
        "categories": [
            "SPR",
            "BKS"
        ]
    },
    {
        "name": "Gregory Smith",
        "region": "South",
        "total_sales": 13237.0,
        "monthly_breakdown": {
            "Jan": 800.0,
            "Feb": 1230.0,
            "Mar": 1091.0,
            "Apr": 801.0,
            "May": 1357.0,
            "Jun": 905.0,
            "Jul": 1510.0,
            "Aug": 1773.0,
            "Sep": 612.0,
            "Oct": 1214.0,
            "Nov": 782.0,
            "Dec": 1162.0
        },
        "categories": [
            "CLT",
            "TOY",
            "ELE"
        ]
    },
    {
        "name": "Andre White",
        "region": "North",
        "total_sales": 17207.0,
        "monthly_breakdown": {
            "Jan": 1647.0,
            "Feb": 1700.0,
            "Mar": 1083.0,
            "Apr": 1865.0,
            "May": 657.0,
            "Jun": 1830.0,
            "Jul": 1048.0,
            "Aug": 1733.0,
            "Sep": 1100.0,
            "Oct": 1738.0,
            "Nov": 834.0,
            "Dec": 1972.0
        },
        "categories": [
            "SPR",
            "CLT"
        ]
    },
    {
        "name": "James Turner",
        "region": "West",
        "total_sales": 16351.0,
        "monthly_breakdown": {
            "Jan": 1406.0,
            "Feb": 1803.0,
            "Mar": 1055.0,
            "Apr": 1498.0,
            "May": 1769.0,
            "Jun": 723.0,
            "Jul": 1258.0,
            "Aug": 508.0,
            "Sep": 1770.0,
            "Oct": 1980.0,
            "Nov": 1361.0,
            "Dec": 1220.0
        },
        "categories": [
            "ELE",
            "AUT"
        ]
    },
    {
        "name": "Kevin Ramirez",
        "region": "South",
        "total_sales": 15057.0,
        "monthly_breakdown": {
            "Jan": 1128.0,
            "Feb": 1658.0,
            "Mar": 1083.0,
            "Apr": 991.0,
            "May": 1089.0,
            "Jun": 1235.0,
            "Jul": 1633.0,
            "Aug": 1600.0,
            "Sep": 1224.0,
            "Oct": 883.0,
            "Nov": 1796.0,
            "Dec": 737.0
        },
        "categories": [
            "ELE"
        ]
    },
    {
        "name": "Laura Sutton",
        "region": "West",
        "total_sales": 11983.0,
        "monthly_breakdown": {
            "Jan": 1475.0,
            "Feb": 882.0,
            "Mar": 637.0,
            "Apr": 810.0,
            "May": 713.0,
            "Jun": 1079.0,
            "Jul": 1652.0,
            "Aug": 1975.0,
            "Sep": 546.0,
            "Oct": 1091.0,
            "Nov": 586.0,
            "Dec": 537.0
        },
        "categories": [
            "SPR",
            "HOM",
            "BKS",
            "CLT",
            "TOY"
        ]
    },
    {
        "name": "Michaela Marshall",
        "region": "South",
        "total_sales": 16057.0,
        "monthly_breakdown": {
            "Jan": 1588.0,
            "Feb": 1814.0,
            "Mar": 629.0,
            "Apr": 1374.0,
            "May": 1920.0,
            "Jun": 545.0,
            "Jul": 1307.0,
            "Aug": 1975.0,
            "Sep": 1714.0,
            "Oct": 1824.0,
            "Nov": 688.0,
            "Dec": 679.0
        },
        "categories": [
            "BKS",
            "AUT",
            "HOM"
        ]
    },
    {
        "name": "Dillon Lee",
        "region": "North",
        "total_sales": 13039.0,
        "monthly_breakdown": {
            "Jan": 1183.0,
            "Feb": 1632.0,
            "Mar": 1496.0,
            "Apr": 962.0,
            "May": 971.0,
            "Jun": 1617.0,
            "Jul": 1073.0,
            "Aug": 593.0,
            "Sep": 675.0,
            "Oct": 840.0,
            "Nov": 729.0,
            "Dec": 1268.0
        },
        "categories": [
            "SPR",
            "ELE",
            "AUT",
            "FUR"
        ]
    },
    {
        "name": "Tami Green",
        "region": "Central",
        "total_sales": 12815.0,
        "monthly_breakdown": {
            "Jan": 1035.0,
            "Feb": 705.0,
            "Mar": 1135.0,
            "Apr": 892.0,
            "May": 1178.0,
            "Jun": 875.0,
            "Jul": 507.0,
            "Aug": 1772.0,
            "Sep": 1303.0,
            "Oct": 1193.0,
            "Nov": 1072.0,
            "Dec": 1148.0
        },
        "categories": [
            "AUT"
        ]
    },
    {
        "name": "Mr. John Chapman",
        "region": "West",
        "total_sales": 15448.0,
        "monthly_breakdown": {
            "Jan": 1200.0,
            "Feb": 1427.0,
            "Mar": 1308.0,
            "Apr": 1267.0,
            "May": 1733.0,
            "Jun": 1603.0,
            "Jul": 800.0,
            "Aug": 1397.0,
            "Sep": 690.0,
            "Oct": 1169.0,
            "Nov": 1091.0,
            "Dec": 1763.0
        },
        "categories": [
            "ELE",
            "CLT",
            "TOY"
        ]
    },
    {
        "name": "Geoffrey Young",
        "region": "Central",
        "total_sales": 15383.0,
        "monthly_breakdown": {
            "Jan": 1450.0,
            "Feb": 1131.0,
            "Mar": 1599.0,
            "Apr": 1246.0,
            "May": 1049.0,
            "Jun": 1425.0,
            "Jul": 1794.0,
            "Aug": 722.0,
            "Sep": 565.0,
            "Oct": 1994.0,
            "Nov": 1002.0,
            "Dec": 1406.0
        },
        "categories": [
            "FUR",
            "BKS",
            "ELE",
            "HOM"
        ]
    },
    {
        "name": "Kayla Smith",
        "region": "South",
        "total_sales": 14870.0,
        "monthly_breakdown": {
            "Jan": 1316.0,
            "Feb": 1783.0,
            "Mar": 659.0,
            "Apr": 508.0,
            "May": 1009.0,
            "Jun": 1477.0,
            "Jul": 1577.0,
            "Aug": 1604.0,
            "Sep": 1257.0,
            "Oct": 1336.0,
            "Nov": 694.0,
            "Dec": 1650.0
        },
        "categories": [
            "TOY",
            "SPR",
            "AUT",
            "FUR",
            "HOM"
        ]
    },
    {
        "name": "Ms. Danielle King DDS",
        "region": "West",
        "total_sales": 12839.0,
        "monthly_breakdown": {
            "Jan": 878.0,
            "Feb": 1024.0,
            "Mar": 725.0,
            "Apr": 1764.0,
            "May": 1781.0,
            "Jun": 510.0,
            "Jul": 1201.0,
            "Aug": 769.0,
            "Sep": 595.0,
            "Oct": 1790.0,
            "Nov": 638.0,
            "Dec": 1164.0
        },
        "categories": [
            "CLT",
            "ELE",
            "TOY",
            "AUT",
            "FUR"
        ]
    },
    {
        "name": "Miguel Graham",
        "region": "North",
        "total_sales": 14132.0,
        "monthly_breakdown": {
            "Jan": 1118.0,
            "Feb": 1068.0,
            "Mar": 634.0,
            "Apr": 797.0,
            "May": 1351.0,
            "Jun": 1460.0,
            "Jul": 1550.0,
            "Aug": 881.0,
            "Sep": 1945.0,
            "Oct": 1306.0,
            "Nov": 1133.0,
            "Dec": 889.0
        },
        "categories": [
            "TOY"
        ]
    },
    {
        "name": "Jesse Calderon",
        "region": "East",
        "total_sales": 13592.0,
        "monthly_breakdown": {
            "Jan": 650.0,
            "Feb": 1375.0,
            "Mar": 1388.0,
            "Apr": 637.0,
            "May": 611.0,
            "Jun": 1128.0,
            "Jul": 1103.0,
            "Aug": 1432.0,
            "Sep": 1959.0,
            "Oct": 710.0,
            "Nov": 1323.0,
            "Dec": 1276.0
        },
        "categories": [
            "BKS"
        ]
    },
    {
        "name": "Sheila Yoder",
        "region": "North",
        "total_sales": 14940.0,
        "monthly_breakdown": {
            "Jan": 1873.0,
            "Feb": 1346.0,
            "Mar": 889.0,
            "Apr": 996.0,
            "May": 1950.0,
            "Jun": 974.0,
            "Jul": 1525.0,
            "Aug": 769.0,
            "Sep": 991.0,
            "Oct": 1844.0,
            "Nov": 501.0,
            "Dec": 1282.0
        },
        "categories": [
            "HOM",
            "FUR",
            "CLT"
        ]
    },
    {
        "name": "Miss Heather Green",
        "region": "West",
        "total_sales": 15902.0,
        "monthly_breakdown": {
            "Jan": 1629.0,
            "Feb": 788.0,
            "Mar": 1055.0,
            "Apr": 1520.0,
            "May": 1668.0,
            "Jun": 795.0,
            "Jul": 1910.0,
            "Aug": 1025.0,
            "Sep": 1545.0,
            "Oct": 1489.0,
            "Nov": 566.0,
            "Dec": 1912.0
        },
        "categories": [
            "FUR",
            "AUT"
        ]
    },
    {
        "name": "Sally Thomas",
        "region": "Central",
        "total_sales": 14351.0,
        "monthly_breakdown": {
            "Jan": 1209.0,
            "Feb": 936.0,
            "Mar": 956.0,
            "Apr": 1876.0,
            "May": 698.0,
            "Jun": 1785.0,
            "Jul": 921.0,
            "Aug": 1319.0,
            "Sep": 781.0,
            "Oct": 1223.0,
            "Nov": 1735.0,
            "Dec": 912.0
        },
        "categories": [
            "TOY",
            "BKS",
            "AUT",
            "FUR",
            "HOM"
        ]
    },
    {
        "name": "Mary Barton",
        "region": "Central",
        "total_sales": 15513.0,
        "monthly_breakdown": {
            "Jan": 1594.0,
            "Feb": 797.0,
            "Mar": 1839.0,
            "Apr": 1737.0,
            "May": 953.0,
            "Jun": 712.0,
            "Jul": 1060.0,
            "Aug": 1583.0,
            "Sep": 1339.0,
            "Oct": 1807.0,
            "Nov": 1382.0,
            "Dec": 710.0
        },
        "categories": [
            "HOM"
        ]
    },
    {
        "name": "Charles Dunn",
        "region": "Central",
        "total_sales": 14077.0,
        "monthly_breakdown": {
            "Jan": 1303.0,
            "Feb": 699.0,
            "Mar": 1488.0,
            "Apr": 1470.0,
            "May": 1424.0,
            "Jun": 857.0,
            "Jul": 1037.0,
            "Aug": 659.0,
            "Sep": 1733.0,
            "Oct": 1456.0,
            "Nov": 1359.0,
            "Dec": 592.0
        },
        "categories": [
            "ELE",
            "TOY",
            "AUT"
        ]
    },
    {
        "name": "Adrian Howe",
        "region": "North",
        "total_sales": 10479.0,
        "monthly_breakdown": {
            "Jan": 670.0,
            "Feb": 1016.0,
            "Mar": 1379.0,
            "Apr": 575.0,
            "May": 1790.0,
            "Jun": 720.0,
            "Jul": 657.0,
            "Aug": 718.0,
            "Sep": 1066.0,
            "Oct": 749.0,
            "Nov": 571.0,
            "Dec": 568.0
        },
        "categories": [
            "SPR",
            "BKS"
        ]
    },
    {
        "name": "Christopher Richardson",
        "region": "West",
        "total_sales": 14608.0,
        "monthly_breakdown": {
            "Jan": 858.0,
            "Feb": 875.0,
            "Mar": 689.0,
            "Apr": 1348.0,
            "May": 793.0,
            "Jun": 1159.0,
            "Jul": 1864.0,
            "Aug": 1710.0,
            "Sep": 1211.0,
            "Oct": 1568.0,
            "Nov": 1422.0,
            "Dec": 1111.0
        },
        "categories": [
            "TOY",
            "CLT",
            "SPR",
            "BKS"
        ]
    },
    {
        "name": "Kimberly Bernard",
        "region": "North",
        "total_sales": 13926.0,
        "monthly_breakdown": {
            "Jan": 786.0,
            "Feb": 1257.0,
            "Mar": 1085.0,
            "Apr": 746.0,
            "May": 1231.0,
            "Jun": 1052.0,
            "Jul": 1163.0,
            "Aug": 765.0,
            "Sep": 1899.0,
            "Oct": 1541.0,
            "Nov": 1283.0,
            "Dec": 1118.0
        },
        "categories": [
            "ELE",
            "HOM"
        ]
    },
    {
        "name": "Justin Pham",
        "region": "East",
        "total_sales": 16743.0,
        "monthly_breakdown": {
            "Jan": 1677.0,
            "Feb": 841.0,
            "Mar": 1147.0,
            "Apr": 1545.0,
            "May": 1992.0,
            "Jun": 1147.0,
            "Jul": 1293.0,
            "Aug": 903.0,
            "Sep": 1794.0,
            "Oct": 1666.0,
            "Nov": 760.0,
            "Dec": 1978.0
        },
        "categories": [
            "CLT",
            "ELE",
            "TOY",
            "HOM",
            "SPR"
        ]
    },
    {
        "name": "Ashley Hinton",
        "region": "South",
        "total_sales": 16170.0,
        "monthly_breakdown": {
            "Jan": 1707.0,
            "Feb": 967.0,
            "Mar": 944.0,
            "Apr": 1111.0,
            "May": 1159.0,
            "Jun": 1723.0,
            "Jul": 1210.0,
            "Aug": 1207.0,
            "Sep": 1810.0,
            "Oct": 1205.0,
            "Nov": 1946.0,
            "Dec": 1181.0
        },
        "categories": [
            "AUT",
            "HOM"
        ]
    },
    {
        "name": "Melissa Villa",
        "region": "North",
        "total_sales": 14456.0,
        "monthly_breakdown": {
            "Jan": 872.0,
            "Feb": 1247.0,
            "Mar": 1751.0,
            "Apr": 1369.0,
            "May": 637.0,
            "Jun": 706.0,
            "Jul": 1523.0,
            "Aug": 1656.0,
            "Sep": 554.0,
            "Oct": 1037.0,
            "Nov": 1977.0,
            "Dec": 1127.0
        },
        "categories": [
            "HOM"
        ]
    },
    {
        "name": "Danielle Garner",
        "region": "East",
        "total_sales": 13766.0,
        "monthly_breakdown": {
            "Jan": 1433.0,
            "Feb": 555.0,
            "Mar": 695.0,
            "Apr": 1320.0,
            "May": 1025.0,
            "Jun": 634.0,
            "Jul": 1658.0,
            "Aug": 650.0,
            "Sep": 853.0,
            "Oct": 1599.0,
            "Nov": 1732.0,
            "Dec": 1612.0
        },
        "categories": [
            "ELE",
            "BKS",
            "AUT"
        ]
    },
    {
        "name": "Andrea Rios",
        "region": "East",
        "total_sales": 17162.0,
        "monthly_breakdown": {
            "Jan": 1267.0,
            "Feb": 984.0,
            "Mar": 1753.0,
            "Apr": 1840.0,
            "May": 1911.0,
            "Jun": 742.0,
            "Jul": 1933.0,
            "Aug": 1400.0,
            "Sep": 1746.0,
            "Oct": 1421.0,
            "Nov": 1162.0,
            "Dec": 1003.0
        },
        "categories": [
            "BKS"
        ]
    },
    {
        "name": "Matthew Reed",
        "region": "West",
        "total_sales": 11925.0,
        "monthly_breakdown": {
            "Jan": 754.0,
            "Feb": 503.0,
            "Mar": 1368.0,
            "Apr": 601.0,
            "May": 540.0,
            "Jun": 1692.0,
            "Jul": 869.0,
            "Aug": 796.0,
            "Sep": 722.0,
            "Oct": 1743.0,
            "Nov": 559.0,
            "Dec": 1778.0
        },
        "categories": [
            "SPR",
            "ELE",
            "FUR"
        ]
    },
    {
        "name": "Philip Meyers",
        "region": "South",
        "total_sales": 14327.0,
        "monthly_breakdown": {
            "Jan": 858.0,
            "Feb": 1089.0,
            "Mar": 1581.0,
            "Apr": 825.0,
            "May": 944.0,
            "Jun": 1757.0,
            "Jul": 879.0,
            "Aug": 1881.0,
            "Sep": 1128.0,
            "Oct": 1128.0,
            "Nov": 519.0,
            "Dec": 1738.0
        },
        "categories": [
            "AUT",
            "SPR",
            "FUR",
            "HOM"
        ]
    },
    {
        "name": "Jeremy Casey",
        "region": "East",
        "total_sales": 14795.0,
        "monthly_breakdown": {
            "Jan": 1410.0,
            "Feb": 1791.0,
            "Mar": 1147.0,
            "Apr": 1800.0,
            "May": 892.0,
            "Jun": 1373.0,
            "Jul": 1008.0,
            "Aug": 713.0,
            "Sep": 1986.0,
            "Oct": 1022.0,
            "Nov": 519.0,
            "Dec": 1134.0
        },
        "categories": [
            "FUR",
            "BKS",
            "HOM",
            "ELE"
        ]
    },
    {
        "name": "Linda Powell",
        "region": "West",
        "total_sales": 13696.0,
        "monthly_breakdown": {
            "Jan": 1113.0,
            "Feb": 777.0,
            "Mar": 1974.0,
            "Apr": 1933.0,
            "May": 533.0,
            "Jun": 684.0,
            "Jul": 1345.0,
            "Aug": 724.0,
            "Sep": 614.0,
            "Oct": 1674.0,
            "Nov": 803.0,
            "Dec": 1522.0
        },
        "categories": [
            "CLT",
            "AUT",
            "BKS",
            "HOM"
        ]
    },
    {
        "name": "Aaron Brock",
        "region": "West",
        "total_sales": 14740.0,
        "monthly_breakdown": {
            "Jan": 1321.0,
            "Feb": 1727.0,
            "Mar": 998.0,
            "Apr": 1179.0,
            "May": 874.0,
            "Jun": 1202.0,
            "Jul": 1197.0,
            "Aug": 1209.0,
            "Sep": 1180.0,
            "Oct": 1438.0,
            "Nov": 540.0,
            "Dec": 1875.0
        },
        "categories": [
            "ELE",
            "TOY",
            "BKS"
        ]
    },
    {
        "name": "Monica Green",
        "region": "East",
        "total_sales": 15435.0,
        "monthly_breakdown": {
            "Jan": 1253.0,
            "Feb": 680.0,
            "Mar": 1839.0,
            "Apr": 873.0,
            "May": 927.0,
            "Jun": 847.0,
            "Jul": 1563.0,
            "Aug": 1676.0,
            "Sep": 1815.0,
            "Oct": 1226.0,
            "Nov": 1586.0,
            "Dec": 1150.0
        },
        "categories": [
            "HOM",
            "CLT",
            "BKS",
            "TOY"
        ]
    },
    {
        "name": "Jennifer Carter",
        "region": "North",
        "total_sales": 16985.0,
        "monthly_breakdown": {
            "Jan": 1734.0,
            "Feb": 1311.0,
            "Mar": 1929.0,
            "Apr": 740.0,
            "May": 1540.0,
            "Jun": 902.0,
            "Jul": 1991.0,
            "Aug": 1831.0,
            "Sep": 1271.0,
            "Oct": 1867.0,
            "Nov": 1236.0,
            "Dec": 633.0
        },
        "categories": [
            "AUT"
        ]
    },
    {
        "name": "Lori Montgomery",
        "region": "North",
        "total_sales": 13749.0,
        "monthly_breakdown": {
            "Jan": 586.0,
            "Feb": 597.0,
            "Mar": 727.0,
            "Apr": 1528.0,
            "May": 556.0,
            "Jun": 1489.0,
            "Jul": 1901.0,
            "Aug": 838.0,
            "Sep": 1062.0,
            "Oct": 1907.0,
            "Nov": 995.0,
            "Dec": 1563.0
        },
        "categories": [
            "FUR",
            "HOM",
            "ELE",
            "SPR"
        ]
    },
    {
        "name": "Amber Crawford",
        "region": "South",
        "total_sales": 16221.0,
        "monthly_breakdown": {
            "Jan": 1754.0,
            "Feb": 681.0,
            "Mar": 1247.0,
            "Apr": 1884.0,
            "May": 1981.0,
            "Jun": 1052.0,
            "Jul": 1305.0,
            "Aug": 911.0,
            "Sep": 1188.0,
            "Oct": 1680.0,
            "Nov": 1883.0,
            "Dec": 655.0
        },
        "categories": [
            "CLT",
            "BKS",
            "TOY",
            "AUT",
            "SPR"
        ]
    },
    {
        "name": "James Spears",
        "region": "West",
        "total_sales": 15286.0,
        "monthly_breakdown": {
            "Jan": 750.0,
            "Feb": 1547.0,
            "Mar": 1024.0,
            "Apr": 1880.0,
            "May": 1767.0,
            "Jun": 1982.0,
            "Jul": 717.0,
            "Aug": 695.0,
            "Sep": 896.0,
            "Oct": 1447.0,
            "Nov": 1314.0,
            "Dec": 1267.0
        },
        "categories": [
            "HOM"
        ]
    },
    {
        "name": "Robert Reed",
        "region": "West",
        "total_sales": 14559.0,
        "monthly_breakdown": {
            "Jan": 1254.0,
            "Feb": 669.0,
            "Mar": 1481.0,
            "Apr": 1421.0,
            "May": 1339.0,
            "Jun": 755.0,
            "Jul": 515.0,
            "Aug": 652.0,
            "Sep": 1349.0,
            "Oct": 1908.0,
            "Nov": 1488.0,
            "Dec": 1728.0
        },
        "categories": [
            "CLT",
            "AUT",
            "SPR"
        ]
    },
    {
        "name": "Teresa Cantrell",
        "region": "East",
        "total_sales": 15111.0,
        "monthly_breakdown": {
            "Jan": 1344.0,
            "Feb": 1142.0,
            "Mar": 1902.0,
            "Apr": 632.0,
            "May": 675.0,
            "Jun": 1556.0,
            "Jul": 1030.0,
            "Aug": 1363.0,
            "Sep": 1168.0,
            "Oct": 1329.0,
            "Nov": 1323.0,
            "Dec": 1647.0
        },
        "categories": [
            "AUT"
        ]
    },
    {
        "name": "Jack Neal",
        "region": "North",
        "total_sales": 17938.0,
        "monthly_breakdown": {
            "Jan": 513.0,
            "Feb": 1451.0,
            "Mar": 1943.0,
            "Apr": 1959.0,
            "May": 1281.0,
            "Jun": 1428.0,
            "Jul": 1113.0,
            "Aug": 1280.0,
            "Sep": 1867.0,
            "Oct": 1974.0,
            "Nov": 1644.0,
            "Dec": 1485.0
        },
        "categories": [
            "AUT",
            "CLT",
            "TOY",
            "HOM"
        ]
    },
    {
        "name": "Marilyn Gregory",
        "region": "North",
        "total_sales": 13473.0,
        "monthly_breakdown": {
            "Jan": 970.0,
            "Feb": 843.0,
            "Mar": 1107.0,
            "Apr": 718.0,
            "May": 1960.0,
            "Jun": 776.0,
            "Jul": 956.0,
            "Aug": 1668.0,
            "Sep": 706.0,
            "Oct": 1265.0,
            "Nov": 1621.0,
            "Dec": 883.0
        },
        "categories": [
            "CLT",
            "SPR",
            "TOY",
            "HOM",
            "AUT"
        ]
    },
    {
        "name": "Mary Hill",
        "region": "South",
        "total_sales": 16125.0,
        "monthly_breakdown": {
            "Jan": 999.0,
            "Feb": 1725.0,
            "Mar": 630.0,
            "Apr": 1821.0,
            "May": 686.0,
            "Jun": 575.0,
            "Jul": 1579.0,
            "Aug": 1669.0,
            "Sep": 1824.0,
            "Oct": 1261.0,
            "Nov": 1498.0,
            "Dec": 1858.0
        },
        "categories": [
            "BKS",
            "HOM"
        ]
    },
    {
        "name": "Lori Sparks",
        "region": "North",
        "total_sales": 13728.0,
        "monthly_breakdown": {
            "Jan": 510.0,
            "Feb": 1319.0,
            "Mar": 1455.0,
            "Apr": 664.0,
            "May": 1078.0,
            "Jun": 1301.0,
            "Jul": 1109.0,
            "Aug": 1049.0,
            "Sep": 1073.0,
            "Oct": 1705.0,
            "Nov": 1880.0,
            "Dec": 585.0
        },
        "categories": [
            "AUT",
            "ELE",
            "HOM",
            "SPR"
        ]
    },
    {
        "name": "Michael Myers",
        "region": "North",
        "total_sales": 15268.0,
        "monthly_breakdown": {
            "Jan": 1758.0,
            "Feb": 1765.0,
            "Mar": 1394.0,
            "Apr": 730.0,
            "May": 1379.0,
            "Jun": 1256.0,
            "Jul": 1523.0,
            "Aug": 1089.0,
            "Sep": 572.0,
            "Oct": 1777.0,
            "Nov": 627.0,
            "Dec": 1398.0
        },
        "categories": [
            "ELE",
            "SPR",
            "BKS",
            "FUR",
            "HOM"
        ]
    },
    {
        "name": "Cody Salazar",
        "region": "South",
        "total_sales": 15929.0,
        "monthly_breakdown": {
            "Jan": 1809.0,
            "Feb": 532.0,
            "Mar": 1518.0,
            "Apr": 1686.0,
            "May": 1128.0,
            "Jun": 1487.0,
            "Jul": 1558.0,
            "Aug": 672.0,
            "Sep": 1553.0,
            "Oct": 1706.0,
            "Nov": 1059.0,
            "Dec": 1221.0
        },
        "categories": [
            "SPR",
            "ELE",
            "AUT",
            "BKS"
        ]
    },
    {
        "name": "Angela Giles",
        "region": "South",
        "total_sales": 12761.0,
        "monthly_breakdown": {
            "Jan": 535.0,
            "Feb": 809.0,
            "Mar": 1051.0,
            "Apr": 1216.0,
            "May": 1117.0,
            "Jun": 1423.0,
            "Jul": 865.0,
            "Aug": 568.0,
            "Sep": 1735.0,
            "Oct": 1388.0,
            "Nov": 1268.0,
            "Dec": 786.0
        },
        "categories": [
            "ELE"
        ]
    },
    {
        "name": "Charles Booth",
        "region": "Central",
        "total_sales": 14061.0,
        "monthly_breakdown": {
            "Jan": 805.0,
            "Feb": 1563.0,
            "Mar": 906.0,
            "Apr": 1608.0,
            "May": 1495.0,
            "Jun": 617.0,
            "Jul": 1768.0,
            "Aug": 1336.0,
            "Sep": 910.0,
            "Oct": 1918.0,
            "Nov": 505.0,
            "Dec": 630.0
        },
        "categories": [
            "TOY",
            "HOM",
            "SPR",
            "AUT"
        ]
    },
    {
        "name": "Brandy Cooley",
        "region": "East",
        "total_sales": 16017.0,
        "monthly_breakdown": {
            "Jan": 1056.0,
            "Feb": 1394.0,
            "Mar": 1931.0,
            "Apr": 1265.0,
            "May": 1689.0,
            "Jun": 1182.0,
            "Jul": 606.0,
            "Aug": 1210.0,
            "Sep": 1063.0,
            "Oct": 1507.0,
            "Nov": 1125.0,
            "Dec": 1989.0
        },
        "categories": [
            "FUR",
            "CLT",
            "BKS"
        ]
    },
    {
        "name": "Christine Leblanc",
        "region": "North",
        "total_sales": 12661.0,
        "monthly_breakdown": {
            "Jan": 716.0,
            "Feb": 1190.0,
            "Mar": 1045.0,
            "Apr": 736.0,
            "May": 1246.0,
            "Jun": 1423.0,
            "Jul": 1230.0,
            "Aug": 1445.0,
            "Sep": 909.0,
            "Oct": 684.0,
            "Nov": 1276.0,
            "Dec": 761.0
        },
        "categories": [
            "AUT",
            "BKS"
        ]
    },
    {
        "name": "Cody Hall",
        "region": "Central",
        "total_sales": 12253.0,
        "monthly_breakdown": {
            "Jan": 888.0,
            "Feb": 841.0,
            "Mar": 535.0,
            "Apr": 1734.0,
            "May": 1420.0,
            "Jun": 1424.0,
            "Jul": 828.0,
            "Aug": 867.0,
            "Sep": 728.0,
            "Oct": 1124.0,
            "Nov": 1280.0,
            "Dec": 584.0
        },
        "categories": [
            "FUR",
            "HOM"
        ]
    },
    {
        "name": "Matthew Ward",
        "region": "Central",
        "total_sales": 12826.0,
        "monthly_breakdown": {
            "Jan": 702.0,
            "Feb": 1736.0,
            "Mar": 1386.0,
            "Apr": 1435.0,
            "May": 605.0,
            "Jun": 1573.0,
            "Jul": 1492.0,
            "Aug": 616.0,
            "Sep": 572.0,
            "Oct": 503.0,
            "Nov": 1205.0,
            "Dec": 1001.0
        },
        "categories": [
            "TOY",
            "SPR",
            "AUT",
            "BKS"
        ]
    },
    {
        "name": "Anthony Stuart",
        "region": "Central",
        "total_sales": 13164.0,
        "monthly_breakdown": {
            "Jan": 812.0,
            "Feb": 862.0,
            "Mar": 1064.0,
            "Apr": 850.0,
            "May": 909.0,
            "Jun": 1179.0,
            "Jul": 570.0,
            "Aug": 1040.0,
            "Sep": 1327.0,
            "Oct": 1256.0,
            "Nov": 1696.0,
            "Dec": 1599.0
        },
        "categories": [
            "CLT",
            "ELE"
        ]
    },
    {
        "name": "Kimberly Carter",
        "region": "East",
        "total_sales": 15427.0,
        "monthly_breakdown": {
            "Jan": 1586.0,
            "Feb": 643.0,
            "Mar": 845.0,
            "Apr": 1679.0,
            "May": 1909.0,
            "Jun": 1164.0,
            "Jul": 1469.0,
            "Aug": 1756.0,
            "Sep": 1018.0,
            "Oct": 1708.0,
            "Nov": 697.0,
            "Dec": 953.0
        },
        "categories": [
            "ELE"
        ]
    },
    {
        "name": "Maria Richard",
        "region": "North",
        "total_sales": 14216.0,
        "monthly_breakdown": {
            "Jan": 1125.0,
            "Feb": 644.0,
            "Mar": 1459.0,
            "Apr": 966.0,
            "May": 1797.0,
            "Jun": 1398.0,
            "Jul": 1804.0,
            "Aug": 621.0,
            "Sep": 984.0,
            "Oct": 1887.0,
            "Nov": 984.0,
            "Dec": 547.0
        },
        "categories": [
            "HOM",
            "BKS",
            "SPR"
        ]
    },
    {
        "name": "Mark Lane",
        "region": "East",
        "total_sales": 16796.0,
        "monthly_breakdown": {
            "Jan": 1402.0,
            "Feb": 1390.0,
            "Mar": 1662.0,
            "Apr": 979.0,
            "May": 1843.0,
            "Jun": 1954.0,
            "Jul": 985.0,
            "Aug": 941.0,
            "Sep": 1308.0,
            "Oct": 1118.0,
            "Nov": 1954.0,
            "Dec": 1260.0
        },
        "categories": [
            "FUR",
            "CLT",
            "TOY",
            "AUT"
        ]
    },
    {
        "name": "Austin Howell",
        "region": "East",
        "total_sales": 13931.0,
        "monthly_breakdown": {
            "Jan": 751.0,
            "Feb": 1843.0,
            "Mar": 1098.0,
            "Apr": 1251.0,
            "May": 1858.0,
            "Jun": 1782.0,
            "Jul": 825.0,
            "Aug": 1028.0,
            "Sep": 778.0,
            "Oct": 708.0,
            "Nov": 717.0,
            "Dec": 1292.0
        },
        "categories": [
            "TOY",
            "SPR"
        ]
    },
    {
        "name": "David Powell",
        "region": "East",
        "total_sales": 15840.0,
        "monthly_breakdown": {
            "Jan": 1256.0,
            "Feb": 1923.0,
            "Mar": 1275.0,
            "Apr": 689.0,
            "May": 1929.0,
            "Jun": 1570.0,
            "Jul": 698.0,
            "Aug": 896.0,
            "Sep": 935.0,
            "Oct": 1833.0,
            "Nov": 1893.0,
            "Dec": 943.0
        },
        "categories": [
            "HOM"
        ]
    },
    {
        "name": "Rick Holt MD",
        "region": "East",
        "total_sales": 12531.0,
        "monthly_breakdown": {
            "Jan": 815.0,
            "Feb": 1654.0,
            "Mar": 1437.0,
            "Apr": 1127.0,
            "May": 1728.0,
            "Jun": 638.0,
            "Jul": 1004.0,
            "Aug": 601.0,
            "Sep": 853.0,
            "Oct": 1368.0,
            "Nov": 507.0,
            "Dec": 799.0
        },
        "categories": [
            "CLT",
            "HOM",
            "BKS"
        ]
    },
    {
        "name": "Ryan Frazier",
        "region": "West",
        "total_sales": 14368.0,
        "monthly_breakdown": {
            "Jan": 537.0,
            "Feb": 1621.0,
            "Mar": 1005.0,
            "Apr": 1117.0,
            "May": 1822.0,
            "Jun": 1904.0,
            "Jul": 528.0,
            "Aug": 1153.0,
            "Sep": 1743.0,
            "Oct": 733.0,
            "Nov": 1159.0,
            "Dec": 1046.0
        },
        "categories": [
            "ELE",
            "BKS",
            "AUT",
            "FUR"
        ]
    },
    {
        "name": "Steven Willis PhD",
        "region": "South",
        "total_sales": 15595.0,
        "monthly_breakdown": {
            "Jan": 1287.0,
            "Feb": 1260.0,
            "Mar": 1097.0,
            "Apr": 1693.0,
            "May": 1485.0,
            "Jun": 937.0,
            "Jul": 1487.0,
            "Aug": 673.0,
            "Sep": 1881.0,
            "Oct": 616.0,
            "Nov": 1867.0,
            "Dec": 1312.0
        },
        "categories": [
            "HOM",
            "ELE",
            "TOY",
            "SPR",
            "FUR"
        ]
    },
    {
        "name": "Christine Cooper",
        "region": "East",
        "total_sales": 13892.0,
        "monthly_breakdown": {
            "Jan": 834.0,
            "Feb": 809.0,
            "Mar": 1495.0,
            "Apr": 1370.0,
            "May": 1038.0,
            "Jun": 1563.0,
            "Jul": 504.0,
            "Aug": 1573.0,
            "Sep": 1290.0,
            "Oct": 1119.0,
            "Nov": 590.0,
            "Dec": 1707.0
        },
        "categories": [
            "HOM",
            "SPR",
            "FUR",
            "CLT",
            "TOY"
        ]
    },
    {
        "name": "Stacy Munoz",
        "region": "South",
        "total_sales": 13525.0,
        "monthly_breakdown": {
            "Jan": 631.0,
            "Feb": 922.0,
            "Mar": 1342.0,
            "Apr": 1650.0,
            "May": 988.0,
            "Jun": 1105.0,
            "Jul": 1462.0,
            "Aug": 1254.0,
            "Sep": 966.0,
            "Oct": 663.0,
            "Nov": 1035.0,
            "Dec": 1507.0
        },
        "categories": [
            "HOM",
            "BKS"
        ]
    },
    {
        "name": "Jerome Wood",
        "region": "North",
        "total_sales": 16428.0,
        "monthly_breakdown": {
            "Jan": 1756.0,
            "Feb": 1896.0,
            "Mar": 1699.0,
            "Apr": 1464.0,
            "May": 968.0,
            "Jun": 1205.0,
            "Jul": 1347.0,
            "Aug": 1170.0,
            "Sep": 1757.0,
            "Oct": 1172.0,
            "Nov": 1428.0,
            "Dec": 566.0
        },
        "categories": [
            "SPR",
            "FUR"
        ]
    },
    {
        "name": "Alison Robbins",
        "region": "North",
        "total_sales": 14181.0,
        "monthly_breakdown": {
            "Jan": 1209.0,
            "Feb": 1457.0,
            "Mar": 569.0,
            "Apr": 614.0,
            "May": 871.0,
            "Jun": 1546.0,
            "Jul": 1145.0,
            "Aug": 925.0,
            "Sep": 689.0,
            "Oct": 1655.0,
            "Nov": 1901.0,
            "Dec": 1600.0
        },
        "categories": [
            "TOY",
            "HOM",
            "ELE",
            "SPR",
            "BKS"
        ]
    },
    {
        "name": "Laura Thomas",
        "region": "South",
        "total_sales": 16281.0,
        "monthly_breakdown": {
            "Jan": 1857.0,
            "Feb": 1542.0,
            "Mar": 1217.0,
            "Apr": 847.0,
            "May": 988.0,
            "Jun": 1409.0,
            "Jul": 1172.0,
            "Aug": 863.0,
            "Sep": 1794.0,
            "Oct": 860.0,
            "Nov": 1936.0,
            "Dec": 1796.0
        },
        "categories": [
            "ELE",
            "AUT"
        ]
    },
    {
        "name": "Christine Wiggins",
        "region": "Central",
        "total_sales": 13774.0,
        "monthly_breakdown": {
            "Jan": 1480.0,
            "Feb": 842.0,
            "Mar": 1544.0,
            "Apr": 924.0,
            "May": 1852.0,
            "Jun": 1589.0,
            "Jul": 845.0,
            "Aug": 873.0,
            "Sep": 710.0,
            "Oct": 1208.0,
            "Nov": 806.0,
            "Dec": 1101.0
        },
        "categories": [
            "FUR",
            "ELE",
            "CLT",
            "HOM",
            "BKS"
        ]
    },
    {
        "name": "Crystal Miller",
        "region": "North",
        "total_sales": 18148.0,
        "monthly_breakdown": {
            "Jan": 1445.0,
            "Feb": 1577.0,
            "Mar": 1737.0,
            "Apr": 1644.0,
            "May": 1965.0,
            "Jun": 1992.0,
            "Jul": 1678.0,
            "Aug": 847.0,
            "Sep": 1891.0,
            "Oct": 1868.0,
            "Nov": 652.0,
            "Dec": 852.0
        },
        "categories": [
            "AUT"
        ]
    },
    {
        "name": "Michael Pennington",
        "region": "North",
        "total_sales": 14992.0,
        "monthly_breakdown": {
            "Jan": 1118.0,
            "Feb": 1593.0,
            "Mar": 860.0,
            "Apr": 1748.0,
            "May": 924.0,
            "Jun": 1091.0,
            "Jul": 1260.0,
            "Aug": 1670.0,
            "Sep": 1743.0,
            "Oct": 579.0,
            "Nov": 1765.0,
            "Dec": 641.0
        },
        "categories": [
            "CLT",
            "ELE",
            "BKS",
            "HOM"
        ]
    },
    {
        "name": "Daniel Hill",
        "region": "East",
        "total_sales": 15697.0,
        "monthly_breakdown": {
            "Jan": 1933.0,
            "Feb": 1454.0,
            "Mar": 1733.0,
            "Apr": 670.0,
            "May": 1090.0,
            "Jun": 1628.0,
            "Jul": 1713.0,
            "Aug": 1470.0,
            "Sep": 1404.0,
            "Oct": 1240.0,
            "Nov": 788.0,
            "Dec": 574.0
        },
        "categories": [
            "TOY"
        ]
    },
    {
        "name": "Deanna Bryan",
        "region": "East",
        "total_sales": 15513.0,
        "monthly_breakdown": {
            "Jan": 1422.0,
            "Feb": 1086.0,
            "Mar": 1873.0,
            "Apr": 807.0,
            "May": 765.0,
            "Jun": 1943.0,
            "Jul": 1719.0,
            "Aug": 1114.0,
            "Sep": 870.0,
            "Oct": 1365.0,
            "Nov": 747.0,
            "Dec": 1802.0
        },
        "categories": [
            "HOM",
            "TOY"
        ]
    },
    {
        "name": "Sandra Lee",
        "region": "West",
        "total_sales": 17695.0,
        "monthly_breakdown": {
            "Jan": 1941.0,
            "Feb": 1778.0,
            "Mar": 1421.0,
            "Apr": 1143.0,
            "May": 1420.0,
            "Jun": 1521.0,
            "Jul": 1507.0,
            "Aug": 1855.0,
            "Sep": 1653.0,
            "Oct": 842.0,
            "Nov": 1238.0,
            "Dec": 1376.0
        },
        "categories": [
            "FUR",
            "TOY"
        ]
    },
    {
        "name": "Angela Coleman",
        "region": "North",
        "total_sales": 15432.0,
        "monthly_breakdown": {
            "Jan": 989.0,
            "Feb": 1847.0,
            "Mar": 1715.0,
            "Apr": 1794.0,
            "May": 1120.0,
            "Jun": 646.0,
            "Jul": 1682.0,
            "Aug": 1061.0,
            "Sep": 1873.0,
            "Oct": 1120.0,
            "Nov": 652.0,
            "Dec": 933.0
        },
        "categories": [
            "AUT",
            "SPR"
        ]
    },
    {
        "name": "Rebecca Sanchez",
        "region": "East",
        "total_sales": 17136.0,
        "monthly_breakdown": {
            "Jan": 1156.0,
            "Feb": 791.0,
            "Mar": 1965.0,
            "Apr": 1833.0,
            "May": 812.0,
            "Jun": 1221.0,
            "Jul": 1765.0,
            "Aug": 1800.0,
            "Sep": 1684.0,
            "Oct": 1129.0,
            "Nov": 1571.0,
            "Dec": 1409.0
        },
        "categories": [
            "CLT",
            "SPR",
            "TOY",
            "FUR"
        ]
    },
    {
        "name": "Lauren Wilkerson",
        "region": "South",
        "total_sales": 14011.0,
        "monthly_breakdown": {
            "Jan": 629.0,
            "Feb": 928.0,
            "Mar": 1969.0,
            "Apr": 1132.0,
            "May": 677.0,
            "Jun": 1651.0,
            "Jul": 1394.0,
            "Aug": 1633.0,
            "Sep": 756.0,
            "Oct": 798.0,
            "Nov": 1033.0,
            "Dec": 1411.0
        },
        "categories": [
            "SPR",
            "AUT"
        ]
    },
    {
        "name": "Gabriella Williams",
        "region": "Central",
        "total_sales": 14945.0,
        "monthly_breakdown": {
            "Jan": 953.0,
            "Feb": 561.0,
            "Mar": 762.0,
            "Apr": 1905.0,
            "May": 830.0,
            "Jun": 591.0,
            "Jul": 753.0,
            "Aug": 1969.0,
            "Sep": 1987.0,
            "Oct": 1498.0,
            "Nov": 1248.0,
            "Dec": 1888.0
        },
        "categories": [
            "AUT"
        ]
    },
    {
        "name": "Jenna Parsons",
        "region": "North",
        "total_sales": 12889.0,
        "monthly_breakdown": {
            "Jan": 728.0,
            "Feb": 1489.0,
            "Mar": 1249.0,
            "Apr": 1277.0,
            "May": 817.0,
            "Jun": 966.0,
            "Jul": 1163.0,
            "Aug": 793.0,
            "Sep": 1172.0,
            "Oct": 1136.0,
            "Nov": 1343.0,
            "Dec": 756.0
        },
        "categories": [
            "CLT",
            "TOY"
        ]
    },
    {
        "name": "Nicole Morales",
        "region": "East",
        "total_sales": 17986.0,
        "monthly_breakdown": {
            "Jan": 1552.0,
            "Feb": 1609.0,
            "Mar": 607.0,
            "Apr": 1055.0,
            "May": 1790.0,
            "Jun": 1665.0,
            "Jul": 1394.0,
            "Aug": 970.0,
            "Sep": 1663.0,
            "Oct": 1815.0,
            "Nov": 1968.0,
            "Dec": 1898.0
        },
        "categories": [
            "ELE",
            "FUR",
            "HOM",
            "CLT"
        ]
    },
    {
        "name": "Patricia Mack",
        "region": "South",
        "total_sales": 14698.0,
        "monthly_breakdown": {
            "Jan": 1163.0,
            "Feb": 741.0,
            "Mar": 1556.0,
            "Apr": 1649.0,
            "May": 649.0,
            "Jun": 555.0,
            "Jul": 1907.0,
            "Aug": 1086.0,
            "Sep": 805.0,
            "Oct": 1545.0,
            "Nov": 1786.0,
            "Dec": 1256.0
        },
        "categories": [
            "HOM"
        ]
    },
    {
        "name": "Ryan Lewis",
        "region": "North",
        "total_sales": 13122.0,
        "monthly_breakdown": {
            "Jan": 1625.0,
            "Feb": 1677.0,
            "Mar": 687.0,
            "Apr": 637.0,
            "May": 1198.0,
            "Jun": 1168.0,
            "Jul": 593.0,
            "Aug": 1730.0,
            "Sep": 703.0,
            "Oct": 1088.0,
            "Nov": 584.0,
            "Dec": 1432.0
        },
        "categories": [
            "ELE",
            "TOY",
            "HOM"
        ]
    },
    {
        "name": "Melissa Nguyen",
        "region": "West",
        "total_sales": 15731.0,
        "monthly_breakdown": {
            "Jan": 1334.0,
            "Feb": 928.0,
            "Mar": 758.0,
            "Apr": 612.0,
            "May": 1230.0,
            "Jun": 987.0,
            "Jul": 1948.0,
            "Aug": 1419.0,
            "Sep": 1645.0,
            "Oct": 1649.0,
            "Nov": 1602.0,
            "Dec": 1619.0
        },
        "categories": [
            "TOY",
            "CLT",
            "SPR",
            "AUT",
            "ELE"
        ]
    },
    {
        "name": "Melissa Miller",
        "region": "South",
        "total_sales": 15212.0,
        "monthly_breakdown": {
            "Jan": 1573.0,
            "Feb": 1857.0,
            "Mar": 1104.0,
            "Apr": 1714.0,
            "May": 541.0,
            "Jun": 560.0,
            "Jul": 1941.0,
            "Aug": 709.0,
            "Sep": 1067.0,
            "Oct": 1156.0,
            "Nov": 1641.0,
            "Dec": 1349.0
        },
        "categories": [
            "AUT",
            "HOM",
            "TOY",
            "BKS",
            "CLT"
        ]
    },
    {
        "name": "Ronald Oconnor",
        "region": "South",
        "total_sales": 13492.0,
        "monthly_breakdown": {
            "Jan": 1228.0,
            "Feb": 1229.0,
            "Mar": 1162.0,
            "Apr": 1205.0,
            "May": 624.0,
            "Jun": 520.0,
            "Jul": 1384.0,
            "Aug": 1582.0,
            "Sep": 889.0,
            "Oct": 1004.0,
            "Nov": 1341.0,
            "Dec": 1324.0
        },
        "categories": [
            "HOM"
        ]
    },
    {
        "name": "Megan Buck",
        "region": "West",
        "total_sales": 15183.0,
        "monthly_breakdown": {
            "Jan": 579.0,
            "Feb": 1492.0,
            "Mar": 1041.0,
            "Apr": 1685.0,
            "May": 1301.0,
            "Jun": 1899.0,
            "Jul": 860.0,
            "Aug": 573.0,
            "Sep": 916.0,
            "Oct": 993.0,
            "Nov": 1912.0,
            "Dec": 1932.0
        },
        "categories": [
            "CLT",
            "AUT",
            "SPR",
            "HOM"
        ]
    },
    {
        "name": "Natasha Bailey",
        "region": "North",
        "total_sales": 18115.0,
        "monthly_breakdown": {
            "Jan": 1448.0,
            "Feb": 1507.0,
            "Mar": 849.0,
            "Apr": 1965.0,
            "May": 1013.0,
            "Jun": 1885.0,
            "Jul": 1672.0,
            "Aug": 1913.0,
            "Sep": 1788.0,
            "Oct": 1798.0,
            "Nov": 945.0,
            "Dec": 1332.0
        },
        "categories": [
            "BKS",
            "AUT",
            "TOY",
            "HOM"
        ]
    },
    {
        "name": "Jerome Jackson",
        "region": "Central",
        "total_sales": 14010.0,
        "monthly_breakdown": {
            "Jan": 1085.0,
            "Feb": 1893.0,
            "Mar": 1439.0,
            "Apr": 1276.0,
            "May": 800.0,
            "Jun": 1830.0,
            "Jul": 1645.0,
            "Aug": 648.0,
            "Sep": 752.0,
            "Oct": 578.0,
            "Nov": 832.0,
            "Dec": 1232.0
        },
        "categories": [
            "BKS",
            "TOY",
            "FUR"
        ]
    },
    {
        "name": "Connie Stark",
        "region": "North",
        "total_sales": 12502.0,
        "monthly_breakdown": {
            "Jan": 986.0,
            "Feb": 1716.0,
            "Mar": 712.0,
            "Apr": 1196.0,
            "May": 707.0,
            "Jun": 986.0,
            "Jul": 1574.0,
            "Aug": 932.0,
            "Sep": 1050.0,
            "Oct": 1002.0,
            "Nov": 956.0,
            "Dec": 685.0
        },
        "categories": [
            "SPR",
            "CLT"
        ]
    },
    {
        "name": "Theresa Flores",
        "region": "South",
        "total_sales": 15536.0,
        "monthly_breakdown": {
            "Jan": 1362.0,
            "Feb": 1944.0,
            "Mar": 1005.0,
            "Apr": 905.0,
            "May": 1598.0,
            "Jun": 1083.0,
            "Jul": 1352.0,
            "Aug": 975.0,
            "Sep": 858.0,
            "Oct": 1736.0,
            "Nov": 1449.0,
            "Dec": 1269.0
        },
        "categories": [
            "BKS"
        ]
    },
    {
        "name": "William Diaz",
        "region": "East",
        "total_sales": 15503.0,
        "monthly_breakdown": {
            "Jan": 1050.0,
            "Feb": 1280.0,
            "Mar": 704.0,
            "Apr": 1802.0,
            "May": 1774.0,
            "Jun": 1558.0,
            "Jul": 1784.0,
            "Aug": 1090.0,
            "Sep": 1786.0,
            "Oct": 695.0,
            "Nov": 1289.0,
            "Dec": 691.0
        },
        "categories": [
            "AUT",
            "BKS"
        ]
    },
    {
        "name": "Steven Martin",
        "region": "North",
        "total_sales": 15369.0,
        "monthly_breakdown": {
            "Jan": 753.0,
            "Feb": 1500.0,
            "Mar": 1836.0,
            "Apr": 608.0,
            "May": 1815.0,
            "Jun": 1132.0,
            "Jul": 867.0,
            "Aug": 1356.0,
            "Sep": 1643.0,
            "Oct": 599.0,
            "Nov": 1328.0,
            "Dec": 1932.0
        },
        "categories": [
            "CLT",
            "BKS"
        ]
    },
    {
        "name": "Joshua Larsen",
        "region": "North",
        "total_sales": 17591.0,
        "monthly_breakdown": {
            "Jan": 1497.0,
            "Feb": 754.0,
            "Mar": 597.0,
            "Apr": 1335.0,
            "May": 1479.0,
            "Jun": 1667.0,
            "Jul": 1738.0,
            "Aug": 1362.0,
            "Sep": 1777.0,
            "Oct": 1631.0,
            "Nov": 1902.0,
            "Dec": 1852.0
        },
        "categories": [
            "HOM",
            "TOY"
        ]
    },
    {
        "name": "Mr. Phillip Moran",
        "region": "North",
        "total_sales": 15237.0,
        "monthly_breakdown": {
            "Jan": 669.0,
            "Feb": 1139.0,
            "Mar": 672.0,
            "Apr": 1997.0,
            "May": 624.0,
            "Jun": 1534.0,
            "Jul": 1076.0,
            "Aug": 1996.0,
            "Sep": 1897.0,
            "Oct": 1673.0,
            "Nov": 1077.0,
            "Dec": 883.0
        },
        "categories": [
            "AUT",
            "CLT",
            "HOM",
            "ELE",
            "TOY"
        ]
    },
    {
        "name": "Charles Hernandez",
        "region": "East",
        "total_sales": 16635.0,
        "monthly_breakdown": {
            "Jan": 1839.0,
            "Feb": 643.0,
            "Mar": 559.0,
            "Apr": 1665.0,
            "May": 1561.0,
            "Jun": 1292.0,
            "Jul": 1936.0,
            "Aug": 1736.0,
            "Sep": 1169.0,
            "Oct": 1268.0,
            "Nov": 1195.0,
            "Dec": 1772.0
        },
        "categories": [
            "CLT",
            "TOY",
            "BKS",
            "HOM"
        ]
    },
    {
        "name": "Nicole Campbell",
        "region": "West",
        "total_sales": 12785.0,
        "monthly_breakdown": {
            "Jan": 520.0,
            "Feb": 826.0,
            "Mar": 510.0,
            "Apr": 668.0,
            "May": 1514.0,
            "Jun": 551.0,
            "Jul": 1466.0,
            "Aug": 1368.0,
            "Sep": 1188.0,
            "Oct": 1929.0,
            "Nov": 1377.0,
            "Dec": 868.0
        },
        "categories": [
            "AUT",
            "BKS",
            "CLT",
            "ELE"
        ]
    },
    {
        "name": "Erik Roach",
        "region": "Central",
        "total_sales": 15960.0,
        "monthly_breakdown": {
            "Jan": 968.0,
            "Feb": 1894.0,
            "Mar": 1656.0,
            "Apr": 1111.0,
            "May": 731.0,
            "Jun": 1015.0,
            "Jul": 932.0,
            "Aug": 967.0,
            "Sep": 1089.0,
            "Oct": 1728.0,
            "Nov": 1940.0,
            "Dec": 1929.0
        },
        "categories": [
            "AUT",
            "CLT",
            "HOM",
            "BKS"
        ]
    },
    {
        "name": "Shannon Anderson",
        "region": "East",
        "total_sales": 12481.0,
        "monthly_breakdown": {
            "Jan": 736.0,
            "Feb": 503.0,
            "Mar": 848.0,
            "Apr": 816.0,
            "May": 709.0,
            "Jun": 956.0,
            "Jul": 601.0,
            "Aug": 1838.0,
            "Sep": 1541.0,
            "Oct": 1489.0,
            "Nov": 1382.0,
            "Dec": 1062.0
        },
        "categories": [
            "SPR",
            "FUR",
            "CLT",
            "BKS"
        ]
    },
    {
        "name": "Mary Price",
        "region": "East",
        "total_sales": 13773.0,
        "monthly_breakdown": {
            "Jan": 1138.0,
            "Feb": 1021.0,
            "Mar": 844.0,
            "Apr": 1816.0,
            "May": 1362.0,
            "Jun": 903.0,
            "Jul": 1458.0,
            "Aug": 791.0,
            "Sep": 834.0,
            "Oct": 1137.0,
            "Nov": 1813.0,
            "Dec": 656.0
        },
        "categories": [
            "SPR",
            "FUR",
            "TOY",
            "HOM"
        ]
    },
    {
        "name": "Kristi Hubbard",
        "region": "South",
        "total_sales": 14356.0,
        "monthly_breakdown": {
            "Jan": 2000.0,
            "Feb": 1223.0,
            "Mar": 872.0,
            "Apr": 1235.0,
            "May": 1501.0,
            "Jun": 1034.0,
            "Jul": 1027.0,
            "Aug": 1305.0,
            "Sep": 1348.0,
            "Oct": 704.0,
            "Nov": 686.0,
            "Dec": 1421.0
        },
        "categories": [
            "ELE",
            "TOY",
            "BKS",
            "AUT"
        ]
    },
    {
        "name": "Dana Ortega",
        "region": "West",
        "total_sales": 13334.0,
        "monthly_breakdown": {
            "Jan": 796.0,
            "Feb": 1293.0,
            "Mar": 1183.0,
            "Apr": 864.0,
            "May": 1432.0,
            "Jun": 810.0,
            "Jul": 1406.0,
            "Aug": 952.0,
            "Sep": 977.0,
            "Oct": 1239.0,
            "Nov": 1564.0,
            "Dec": 818.0
        },
        "categories": [
            "FUR",
            "HOM"
        ]
    },
    {
        "name": "Jeffery White",
        "region": "West",
        "total_sales": 14598.0,
        "monthly_breakdown": {
            "Jan": 624.0,
            "Feb": 1578.0,
            "Mar": 787.0,
            "Apr": 1952.0,
            "May": 984.0,
            "Jun": 1014.0,
            "Jul": 1625.0,
            "Aug": 687.0,
            "Sep": 1977.0,
            "Oct": 1879.0,
            "Nov": 917.0,
            "Dec": 574.0
        },
        "categories": [
            "CLT",
            "AUT"
        ]
    },
    {
        "name": "John Rodriguez",
        "region": "North",
        "total_sales": 18203.0,
        "monthly_breakdown": {
            "Jan": 580.0,
            "Feb": 1842.0,
            "Mar": 1058.0,
            "Apr": 1941.0,
            "May": 615.0,
            "Jun": 1507.0,
            "Jul": 1956.0,
            "Aug": 1618.0,
            "Sep": 1622.0,
            "Oct": 1781.0,
            "Nov": 1997.0,
            "Dec": 1686.0
        },
        "categories": [
            "AUT",
            "CLT",
            "BKS"
        ]
    },
    {
        "name": "Leroy Perez",
        "region": "West",
        "total_sales": 15014.0,
        "monthly_breakdown": {
            "Jan": 1942.0,
            "Feb": 782.0,
            "Mar": 1493.0,
            "Apr": 719.0,
            "May": 1230.0,
            "Jun": 826.0,
            "Jul": 1661.0,
            "Aug": 1999.0,
            "Sep": 612.0,
            "Oct": 1496.0,
            "Nov": 911.0,
            "Dec": 1343.0
        },
        "categories": [
            "AUT"
        ]
    },
    {
        "name": "Robert Conner",
        "region": "Central",
        "total_sales": 18231.0,
        "monthly_breakdown": {
            "Jan": 1476.0,
            "Feb": 1418.0,
            "Mar": 1434.0,
            "Apr": 1496.0,
            "May": 1121.0,
            "Jun": 1751.0,
            "Jul": 1771.0,
            "Aug": 1301.0,
            "Sep": 1991.0,
            "Oct": 1554.0,
            "Nov": 1459.0,
            "Dec": 1459.0
        },
        "categories": [
            "SPR",
            "TOY",
            "HOM"
        ]
    },
    {
        "name": "Alicia Kelly",
        "region": "Central",
        "total_sales": 15412.0,
        "monthly_breakdown": {
            "Jan": 828.0,
            "Feb": 1529.0,
            "Mar": 1220.0,
            "Apr": 1545.0,
            "May": 1393.0,
            "Jun": 1216.0,
            "Jul": 1382.0,
            "Aug": 569.0,
            "Sep": 1703.0,
            "Oct": 1781.0,
            "Nov": 1439.0,
            "Dec": 807.0
        },
        "categories": [
            "TOY",
            "BKS",
            "FUR",
            "SPR"
        ]
    },
    {
        "name": "James Harris",
        "region": "West",
        "total_sales": 16308.0,
        "monthly_breakdown": {
            "Jan": 1776.0,
            "Feb": 1714.0,
            "Mar": 1077.0,
            "Apr": 953.0,
            "May": 1882.0,
            "Jun": 1781.0,
            "Jul": 1704.0,
            "Aug": 1369.0,
            "Sep": 728.0,
            "Oct": 821.0,
            "Nov": 1574.0,
            "Dec": 929.0
        },
        "categories": [
            "BKS",
            "TOY"
        ]
    },
    {
        "name": "Rachel Gardner",
        "region": "East",
        "total_sales": 15964.0,
        "monthly_breakdown": {
            "Jan": 1407.0,
            "Feb": 842.0,
            "Mar": 1211.0,
            "Apr": 1753.0,
            "May": 1155.0,
            "Jun": 1170.0,
            "Jul": 1976.0,
            "Aug": 976.0,
            "Sep": 1039.0,
            "Oct": 1491.0,
            "Nov": 1167.0,
            "Dec": 1777.0
        },
        "categories": [
            "BKS",
            "TOY",
            "CLT",
            "ELE",
            "AUT"
        ]
    },
    {
        "name": "Philip Oliver",
        "region": "Central",
        "total_sales": 14994.0,
        "monthly_breakdown": {
            "Jan": 532.0,
            "Feb": 1309.0,
            "Mar": 1177.0,
            "Apr": 1276.0,
            "May": 960.0,
            "Jun": 1321.0,
            "Jul": 1145.0,
            "Aug": 1437.0,
            "Sep": 1309.0,
            "Oct": 1616.0,
            "Nov": 1614.0,
            "Dec": 1298.0
        },
        "categories": [
            "FUR",
            "CLT"
        ]
    },
    {
        "name": "Steven Ruiz",
        "region": "West",
        "total_sales": 12766.0,
        "monthly_breakdown": {
            "Jan": 654.0,
            "Feb": 1245.0,
            "Mar": 880.0,
            "Apr": 1289.0,
            "May": 718.0,
            "Jun": 711.0,
            "Jul": 802.0,
            "Aug": 1191.0,
            "Sep": 1806.0,
            "Oct": 1119.0,
            "Nov": 1045.0,
            "Dec": 1306.0
        },
        "categories": [
            "CLT",
            "AUT",
            "HOM",
            "SPR",
            "TOY"
        ]
    },
    {
        "name": "Tyler Rodriguez",
        "region": "West",
        "total_sales": 14066.0,
        "monthly_breakdown": {
            "Jan": 1109.0,
            "Feb": 1902.0,
            "Mar": 1143.0,
            "Apr": 855.0,
            "May": 1498.0,
            "Jun": 1528.0,
            "Jul": 1993.0,
            "Aug": 795.0,
            "Sep": 603.0,
            "Oct": 970.0,
            "Nov": 1012.0,
            "Dec": 658.0
        },
        "categories": [
            "ELE"
        ]
    },
    {
        "name": "Tommy Johnson",
        "region": "East",
        "total_sales": 13667.0,
        "monthly_breakdown": {
            "Jan": 507.0,
            "Feb": 1108.0,
            "Mar": 591.0,
            "Apr": 836.0,
            "May": 1384.0,
            "Jun": 721.0,
            "Jul": 508.0,
            "Aug": 1972.0,
            "Sep": 1187.0,
            "Oct": 1931.0,
            "Nov": 1047.0,
            "Dec": 1875.0
        },
        "categories": [
            "TOY",
            "FUR",
            "AUT"
        ]
    },
    {
        "name": "Amanda Blair",
        "region": "North",
        "total_sales": 15348.0,
        "monthly_breakdown": {
            "Jan": 1956.0,
            "Feb": 671.0,
            "Mar": 1554.0,
            "Apr": 716.0,
            "May": 1132.0,
            "Jun": 599.0,
            "Jul": 637.0,
            "Aug": 656.0,
            "Sep": 1913.0,
            "Oct": 1970.0,
            "Nov": 1633.0,
            "Dec": 1911.0
        },
        "categories": [
            "HOM",
            "BKS",
            "FUR",
            "CLT"
        ]
    },
    {
        "name": "Christopher Flores",
        "region": "West",
        "total_sales": 13615.0,
        "monthly_breakdown": {
            "Jan": 1524.0,
            "Feb": 1023.0,
            "Mar": 871.0,
            "Apr": 1622.0,
            "May": 1274.0,
            "Jun": 1322.0,
            "Jul": 951.0,
            "Aug": 1816.0,
            "Sep": 1196.0,
            "Oct": 673.0,
            "Nov": 643.0,
            "Dec": 700.0
        },
        "categories": [
            "FUR",
            "CLT",
            "ELE",
            "BKS"
        ]
    },
    {
        "name": "Vanessa James",
        "region": "West",
        "total_sales": 14683.0,
        "monthly_breakdown": {
            "Jan": 1328.0,
            "Feb": 1910.0,
            "Mar": 728.0,
            "Apr": 1976.0,
            "May": 893.0,
            "Jun": 1874.0,
            "Jul": 998.0,
            "Aug": 1096.0,
            "Sep": 614.0,
            "Oct": 774.0,
            "Nov": 1633.0,
            "Dec": 859.0
        },
        "categories": [
            "TOY",
            "SPR"
        ]
    },
    {
        "name": "Sean Pearson",
        "region": "West",
        "total_sales": 14713.0,
        "monthly_breakdown": {
            "Jan": 763.0,
            "Feb": 1104.0,
            "Mar": 1294.0,
            "Apr": 1465.0,
            "May": 704.0,
            "Jun": 1895.0,
            "Jul": 1037.0,
            "Aug": 1949.0,
            "Sep": 1311.0,
            "Oct": 795.0,
            "Nov": 724.0,
            "Dec": 1672.0
        },
        "categories": [
            "SPR",
            "HOM",
            "CLT"
        ]
    },
    {
        "name": "Jesse Chandler",
        "region": "East",
        "total_sales": 14806.0,
        "monthly_breakdown": {
            "Jan": 1640.0,
            "Feb": 1277.0,
            "Mar": 1426.0,
            "Apr": 1654.0,
            "May": 1565.0,
            "Jun": 1095.0,
            "Jul": 741.0,
            "Aug": 1139.0,
            "Sep": 1043.0,
            "Oct": 1486.0,
            "Nov": 911.0,
            "Dec": 829.0
        },
        "categories": [
            "TOY",
            "CLT",
            "FUR",
            "AUT",
            "SPR"
        ]
    },
    {
        "name": "Shelia Zimmerman",
        "region": "West",
        "total_sales": 12922.0,
        "monthly_breakdown": {
            "Jan": 813.0,
            "Feb": 539.0,
            "Mar": 1084.0,
            "Apr": 1155.0,
            "May": 1711.0,
            "Jun": 961.0,
            "Jul": 504.0,
            "Aug": 814.0,
            "Sep": 1347.0,
            "Oct": 1268.0,
            "Nov": 1317.0,
            "Dec": 1409.0
        },
        "categories": [
            "TOY",
            "FUR",
            "BKS",
            "ELE",
            "HOM"
        ]
    },
    {
        "name": "Patrick Shannon",
        "region": "South",
        "total_sales": 15478.0,
        "monthly_breakdown": {
            "Jan": 1066.0,
            "Feb": 797.0,
            "Mar": 1377.0,
            "Apr": 1459.0,
            "May": 1569.0,
            "Jun": 847.0,
            "Jul": 1174.0,
            "Aug": 1419.0,
            "Sep": 1757.0,
            "Oct": 1949.0,
            "Nov": 1545.0,
            "Dec": 519.0
        },
        "categories": [
            "SPR",
            "BKS",
            "CLT"
        ]
    },
    {
        "name": "Roger Carroll MD",
        "region": "East",
        "total_sales": 12347.0,
        "monthly_breakdown": {
            "Jan": 987.0,
            "Feb": 826.0,
            "Mar": 1301.0,
            "Apr": 800.0,
            "May": 1800.0,
            "Jun": 987.0,
            "Jul": 1444.0,
            "Aug": 591.0,
            "Sep": 1346.0,
            "Oct": 696.0,
            "Nov": 617.0,
            "Dec": 952.0
        },
        "categories": [
            "SPR",
            "HOM",
            "TOY"
        ]
    },
    {
        "name": "Casey Rangel",
        "region": "South",
        "total_sales": 15147.0,
        "monthly_breakdown": {
            "Jan": 1510.0,
            "Feb": 1382.0,
            "Mar": 1172.0,
            "Apr": 1636.0,
            "May": 1997.0,
            "Jun": 1623.0,
            "Jul": 1478.0,
            "Aug": 737.0,
            "Sep": 532.0,
            "Oct": 1094.0,
            "Nov": 1142.0,
            "Dec": 844.0
        },
        "categories": [
            "HOM",
            "BKS",
            "SPR",
            "ELE",
            "CLT"
        ]
    },
    {
        "name": "Heather Nelson",
        "region": "Central",
        "total_sales": 14744.0,
        "monthly_breakdown": {
            "Jan": 1166.0,
            "Feb": 1472.0,
            "Mar": 1183.0,
            "Apr": 1791.0,
            "May": 1875.0,
            "Jun": 1034.0,
            "Jul": 942.0,
            "Aug": 891.0,
            "Sep": 546.0,
            "Oct": 731.0,
            "Nov": 1340.0,
            "Dec": 1773.0
        },
        "categories": [
            "ELE"
        ]
    },
    {
        "name": "Theresa Mejia",
        "region": "West",
        "total_sales": 16618.0,
        "monthly_breakdown": {
            "Jan": 677.0,
            "Feb": 1674.0,
            "Mar": 1429.0,
            "Apr": 1465.0,
            "May": 1831.0,
            "Jun": 1281.0,
            "Jul": 1213.0,
            "Aug": 629.0,
            "Sep": 1694.0,
            "Oct": 1967.0,
            "Nov": 1242.0,
            "Dec": 1516.0
        },
        "categories": [
            "BKS"
        ]
    },
    {
        "name": "Paul Barber",
        "region": "South",
        "total_sales": 13720.0,
        "monthly_breakdown": {
            "Jan": 782.0,
            "Feb": 1031.0,
            "Mar": 1677.0,
            "Apr": 1730.0,
            "May": 1506.0,
            "Jun": 833.0,
            "Jul": 1177.0,
            "Aug": 550.0,
            "Sep": 1368.0,
            "Oct": 1326.0,
            "Nov": 761.0,
            "Dec": 979.0
        },
        "categories": [
            "AUT"
        ]
    },
    {
        "name": "Andrew Wallace",
        "region": "North",
        "total_sales": 12590.0,
        "monthly_breakdown": {
            "Jan": 932.0,
            "Feb": 825.0,
            "Mar": 1091.0,
            "Apr": 516.0,
            "May": 1727.0,
            "Jun": 1071.0,
            "Jul": 873.0,
            "Aug": 626.0,
            "Sep": 1807.0,
            "Oct": 594.0,
            "Nov": 1758.0,
            "Dec": 770.0
        },
        "categories": [
            "CLT",
            "AUT"
        ]
    },
    {
        "name": "Luke Mahoney",
        "region": "South",
        "total_sales": 16679.0,
        "monthly_breakdown": {
            "Jan": 1422.0,
            "Feb": 1766.0,
            "Mar": 1446.0,
            "Apr": 1648.0,
            "May": 519.0,
            "Jun": 1017.0,
            "Jul": 1801.0,
            "Aug": 687.0,
            "Sep": 1950.0,
            "Oct": 1377.0,
            "Nov": 1658.0,
            "Dec": 1388.0
        },
        "categories": [
            "ELE"
        ]
    },
    {
        "name": "Aaron Wallace",
        "region": "Central",
        "total_sales": 15631.0,
        "monthly_breakdown": {
            "Jan": 1279.0,
            "Feb": 1800.0,
            "Mar": 1106.0,
            "Apr": 1057.0,
            "May": 1129.0,
            "Jun": 1902.0,
            "Jul": 807.0,
            "Aug": 927.0,
            "Sep": 1798.0,
            "Oct": 1227.0,
            "Nov": 1675.0,
            "Dec": 924.0
        },
        "categories": [
            "CLT",
            "AUT",
            "FUR"
        ]
    },
    {
        "name": "Billy Alexander",
        "region": "East",
        "total_sales": 15806.0,
        "monthly_breakdown": {
            "Jan": 1723.0,
            "Feb": 1374.0,
            "Mar": 1607.0,
            "Apr": 1862.0,
            "May": 1428.0,
            "Jun": 903.0,
            "Jul": 818.0,
            "Aug": 1801.0,
            "Sep": 1345.0,
            "Oct": 816.0,
            "Nov": 635.0,
            "Dec": 1494.0
        },
        "categories": [
            "ELE",
            "AUT"
        ]
    },
    {
        "name": "David Zimmerman",
        "region": "East",
        "total_sales": 17343.0,
        "monthly_breakdown": {
            "Jan": 818.0,
            "Feb": 1882.0,
            "Mar": 1945.0,
            "Apr": 1984.0,
            "May": 1894.0,
            "Jun": 1559.0,
            "Jul": 940.0,
            "Aug": 1341.0,
            "Sep": 897.0,
            "Oct": 1081.0,
            "Nov": 1570.0,
            "Dec": 1432.0
        },
        "categories": [
            "CLT",
            "AUT",
            "SPR",
            "FUR"
        ]
    },
    {
        "name": "Erin Goodman",
        "region": "East",
        "total_sales": 13563.0,
        "monthly_breakdown": {
            "Jan": 1053.0,
            "Feb": 1078.0,
            "Mar": 1064.0,
            "Apr": 1054.0,
            "May": 1794.0,
            "Jun": 877.0,
            "Jul": 1076.0,
            "Aug": 879.0,
            "Sep": 1565.0,
            "Oct": 605.0,
            "Nov": 908.0,
            "Dec": 1610.0
        },
        "categories": [
            "AUT",
            "SPR",
            "HOM",
            "ELE"
        ]
    },
    {
        "name": "Alexis Schneider",
        "region": "Central",
        "total_sales": 15694.0,
        "monthly_breakdown": {
            "Jan": 1392.0,
            "Feb": 1848.0,
            "Mar": 854.0,
            "Apr": 1840.0,
            "May": 1626.0,
            "Jun": 1035.0,
            "Jul": 654.0,
            "Aug": 1009.0,
            "Sep": 1782.0,
            "Oct": 1307.0,
            "Nov": 638.0,
            "Dec": 1709.0
        },
        "categories": [
            "FUR",
            "AUT",
            "TOY"
        ]
    },
    {
        "name": "Lacey Page",
        "region": "Central",
        "total_sales": 17105.0,
        "monthly_breakdown": {
            "Jan": 1506.0,
            "Feb": 1806.0,
            "Mar": 1976.0,
            "Apr": 1393.0,
            "May": 1613.0,
            "Jun": 1691.0,
            "Jul": 681.0,
            "Aug": 1142.0,
            "Sep": 1982.0,
            "Oct": 646.0,
            "Nov": 1945.0,
            "Dec": 724.0
        },
        "categories": [
            "AUT",
            "HOM",
            "SPR"
        ]
    },
    {
        "name": "Debra Beck",
        "region": "North",
        "total_sales": 16591.0,
        "monthly_breakdown": {
            "Jan": 505.0,
            "Feb": 1296.0,
            "Mar": 1181.0,
            "Apr": 1428.0,
            "May": 1699.0,
            "Jun": 1404.0,
            "Jul": 1246.0,
            "Aug": 1583.0,
            "Sep": 1846.0,
            "Oct": 1973.0,
            "Nov": 1681.0,
            "Dec": 749.0
        },
        "categories": [
            "TOY",
            "CLT",
            "SPR",
            "AUT"
        ]
    },
    {
        "name": "Brian Brown",
        "region": "West",
        "total_sales": 14813.0,
        "monthly_breakdown": {
            "Jan": 1852.0,
            "Feb": 978.0,
            "Mar": 1399.0,
            "Apr": 1217.0,
            "May": 1748.0,
            "Jun": 1037.0,
            "Jul": 798.0,
            "Aug": 1157.0,
            "Sep": 1096.0,
            "Oct": 1508.0,
            "Nov": 528.0,
            "Dec": 1495.0
        },
        "categories": [
            "AUT",
            "FUR",
            "ELE",
            "BKS"
        ]
    },
    {
        "name": "Jeffrey Colon",
        "region": "East",
        "total_sales": 15622.0,
        "monthly_breakdown": {
            "Jan": 1893.0,
            "Feb": 1019.0,
            "Mar": 1952.0,
            "Apr": 1047.0,
            "May": 1179.0,
            "Jun": 1293.0,
            "Jul": 1250.0,
            "Aug": 1865.0,
            "Sep": 1277.0,
            "Oct": 740.0,
            "Nov": 1101.0,
            "Dec": 1006.0
        },
        "categories": [
            "FUR",
            "AUT",
            "BKS"
        ]
    },
    {
        "name": "Christopher Mcdowell",
        "region": "East",
        "total_sales": 13772.0,
        "monthly_breakdown": {
            "Jan": 720.0,
            "Feb": 1009.0,
            "Mar": 806.0,
            "Apr": 646.0,
            "May": 1893.0,
            "Jun": 898.0,
            "Jul": 1172.0,
            "Aug": 899.0,
            "Sep": 1131.0,
            "Oct": 1511.0,
            "Nov": 1733.0,
            "Dec": 1354.0
        },
        "categories": [
            "ELE",
            "HOM",
            "CLT"
        ]
    },
    {
        "name": "Joe Wilson",
        "region": "North",
        "total_sales": 13068.0,
        "monthly_breakdown": {
            "Jan": 758.0,
            "Feb": 1206.0,
            "Mar": 1342.0,
            "Apr": 869.0,
            "May": 1046.0,
            "Jun": 829.0,
            "Jul": 1241.0,
            "Aug": 1283.0,
            "Sep": 1208.0,
            "Oct": 1142.0,
            "Nov": 1114.0,
            "Dec": 1030.0
        },
        "categories": [
            "BKS",
            "FUR",
            "HOM",
            "CLT",
            "TOY"
        ]
    },
    {
        "name": "Tammy Phelps",
        "region": "East",
        "total_sales": 14944.0,
        "monthly_breakdown": {
            "Jan": 1875.0,
            "Feb": 1691.0,
            "Mar": 942.0,
            "Apr": 1434.0,
            "May": 1137.0,
            "Jun": 749.0,
            "Jul": 1743.0,
            "Aug": 912.0,
            "Sep": 1885.0,
            "Oct": 684.0,
            "Nov": 872.0,
            "Dec": 1020.0
        },
        "categories": [
            "AUT",
            "TOY",
            "BKS"
        ]
    },
    {
        "name": "Christina Erickson",
        "region": "Central",
        "total_sales": 14952.0,
        "monthly_breakdown": {
            "Jan": 1700.0,
            "Feb": 1386.0,
            "Mar": 1921.0,
            "Apr": 615.0,
            "May": 1938.0,
            "Jun": 618.0,
            "Jul": 1432.0,
            "Aug": 1406.0,
            "Sep": 1223.0,
            "Oct": 560.0,
            "Nov": 616.0,
            "Dec": 1537.0
        },
        "categories": [
            "BKS"
        ]
    },
    {
        "name": "Melanie Bell",
        "region": "East",
        "total_sales": 15119.0,
        "monthly_breakdown": {
            "Jan": 907.0,
            "Feb": 1231.0,
            "Mar": 800.0,
            "Apr": 879.0,
            "May": 1159.0,
            "Jun": 1207.0,
            "Jul": 1957.0,
            "Aug": 573.0,
            "Sep": 1592.0,
            "Oct": 1534.0,
            "Nov": 1638.0,
            "Dec": 1642.0
        },
        "categories": [
            "SPR",
            "ELE"
        ]
    },
    {
        "name": "Marcus Smith",
        "region": "Central",
        "total_sales": 17252.0,
        "monthly_breakdown": {
            "Jan": 1023.0,
            "Feb": 953.0,
            "Mar": 1726.0,
            "Apr": 1422.0,
            "May": 1976.0,
            "Jun": 1586.0,
            "Jul": 1243.0,
            "Aug": 1780.0,
            "Sep": 1931.0,
            "Oct": 1033.0,
            "Nov": 1458.0,
            "Dec": 1121.0
        },
        "categories": [
            "CLT",
            "TOY"
        ]
    },
    {
        "name": "Heather Stephenson",
        "region": "Central",
        "total_sales": 13922.0,
        "monthly_breakdown": {
            "Jan": 1013.0,
            "Feb": 557.0,
            "Mar": 1346.0,
            "Apr": 1730.0,
            "May": 1376.0,
            "Jun": 767.0,
            "Jul": 917.0,
            "Aug": 1933.0,
            "Sep": 1013.0,
            "Oct": 971.0,
            "Nov": 1494.0,
            "Dec": 805.0
        },
        "categories": [
            "TOY"
        ]
    },
    {
        "name": "Andrew Estrada",
        "region": "East",
        "total_sales": 15656.0,
        "monthly_breakdown": {
            "Jan": 1216.0,
            "Feb": 912.0,
            "Mar": 1736.0,
            "Apr": 564.0,
            "May": 1174.0,
            "Jun": 1580.0,
            "Jul": 1877.0,
            "Aug": 1195.0,
            "Sep": 1300.0,
            "Oct": 1262.0,
            "Nov": 903.0,
            "Dec": 1937.0
        },
        "categories": [
            "AUT"
        ]
    },
    {
        "name": "Patricia Hurley",
        "region": "Central",
        "total_sales": 16469.0,
        "monthly_breakdown": {
            "Jan": 1286.0,
            "Feb": 1565.0,
            "Mar": 1970.0,
            "Apr": 1123.0,
            "May": 1076.0,
            "Jun": 1887.0,
            "Jul": 1615.0,
            "Aug": 999.0,
            "Sep": 993.0,
            "Oct": 1864.0,
            "Nov": 1002.0,
            "Dec": 1089.0
        },
        "categories": [
            "TOY"
        ]
    },
    {
        "name": "Kelly Hernandez",
        "region": "South",
        "total_sales": 15692.0,
        "monthly_breakdown": {
            "Jan": 1124.0,
            "Feb": 1892.0,
            "Mar": 616.0,
            "Apr": 1343.0,
            "May": 1728.0,
            "Jun": 1629.0,
            "Jul": 1168.0,
            "Aug": 1858.0,
            "Sep": 1219.0,
            "Oct": 1563.0,
            "Nov": 922.0,
            "Dec": 630.0
        },
        "categories": [
            "HOM",
            "BKS",
            "TOY"
        ]
    },
    {
        "name": "Heather Price",
        "region": "Central",
        "total_sales": 16348.0,
        "monthly_breakdown": {
            "Jan": 1957.0,
            "Feb": 1438.0,
            "Mar": 1485.0,
            "Apr": 1364.0,
            "May": 1095.0,
            "Jun": 1380.0,
            "Jul": 1005.0,
            "Aug": 936.0,
            "Sep": 1500.0,
            "Oct": 987.0,
            "Nov": 1845.0,
            "Dec": 1356.0
        },
        "categories": [
            "FUR",
            "TOY",
            "CLT",
            "HOM",
            "BKS"
        ]
    },
    {
        "name": "Dawn Hughes",
        "region": "Central",
        "total_sales": 15004.0,
        "monthly_breakdown": {
            "Jan": 661.0,
            "Feb": 930.0,
            "Mar": 1727.0,
            "Apr": 1622.0,
            "May": 1903.0,
            "Jun": 1863.0,
            "Jul": 526.0,
            "Aug": 603.0,
            "Sep": 1762.0,
            "Oct": 515.0,
            "Nov": 1706.0,
            "Dec": 1186.0
        },
        "categories": [
            "ELE",
            "HOM"
        ]
    },
    {
        "name": "Jennifer Lopez",
        "region": "West",
        "total_sales": 15061.0,
        "monthly_breakdown": {
            "Jan": 680.0,
            "Feb": 544.0,
            "Mar": 1699.0,
            "Apr": 1220.0,
            "May": 1657.0,
            "Jun": 1583.0,
            "Jul": 850.0,
            "Aug": 1180.0,
            "Sep": 1623.0,
            "Oct": 1099.0,
            "Nov": 1062.0,
            "Dec": 1864.0
        },
        "categories": [
            "AUT",
            "TOY",
            "FUR"
        ]
    },
    {
        "name": "Janet Ramsey",
        "region": "West",
        "total_sales": 14684.0,
        "monthly_breakdown": {
            "Jan": 778.0,
            "Feb": 1475.0,
            "Mar": 1458.0,
            "Apr": 921.0,
            "May": 1771.0,
            "Jun": 637.0,
            "Jul": 766.0,
            "Aug": 1745.0,
            "Sep": 1062.0,
            "Oct": 1200.0,
            "Nov": 1035.0,
            "Dec": 1836.0
        },
        "categories": [
            "CLT",
            "BKS"
        ]
    },
    {
        "name": "Katherine Holden",
        "region": "West",
        "total_sales": 14689.0,
        "monthly_breakdown": {
            "Jan": 1688.0,
            "Feb": 716.0,
            "Mar": 1876.0,
            "Apr": 1651.0,
            "May": 1538.0,
            "Jun": 1086.0,
            "Jul": 1038.0,
            "Aug": 1168.0,
            "Sep": 1201.0,
            "Oct": 856.0,
            "Nov": 520.0,
            "Dec": 1351.0
        },
        "categories": [
            "SPR",
            "BKS",
            "HOM",
            "FUR"
        ]
    },
    {
        "name": "Mark Carroll",
        "region": "North",
        "total_sales": 16258.0,
        "monthly_breakdown": {
            "Jan": 1955.0,
            "Feb": 1533.0,
            "Mar": 1663.0,
            "Apr": 1287.0,
            "May": 1318.0,
            "Jun": 1571.0,
            "Jul": 1142.0,
            "Aug": 872.0,
            "Sep": 1197.0,
            "Oct": 1418.0,
            "Nov": 1536.0,
            "Dec": 766.0
        },
        "categories": [
            "ELE",
            "TOY",
            "CLT"
        ]
    },
    {
        "name": "Chelsea Mccoy",
        "region": "Central",
        "total_sales": 15002.0,
        "monthly_breakdown": {
            "Jan": 1375.0,
            "Feb": 1747.0,
            "Mar": 990.0,
            "Apr": 541.0,
            "May": 1513.0,
            "Jun": 640.0,
            "Jul": 1430.0,
            "Aug": 830.0,
            "Sep": 1944.0,
            "Oct": 1710.0,
            "Nov": 1395.0,
            "Dec": 887.0
        },
        "categories": [
            "AUT",
            "ELE",
            "CLT",
            "HOM"
        ]
    },
    {
        "name": "Colleen Beasley",
        "region": "East",
        "total_sales": 15219.0,
        "monthly_breakdown": {
            "Jan": 972.0,
            "Feb": 1267.0,
            "Mar": 1656.0,
            "Apr": 1424.0,
            "May": 703.0,
            "Jun": 861.0,
            "Jul": 1062.0,
            "Aug": 1487.0,
            "Sep": 1182.0,
            "Oct": 1511.0,
            "Nov": 1376.0,
            "Dec": 1718.0
        },
        "categories": [
            "SPR",
            "CLT",
            "FUR",
            "ELE"
        ]
    },
    {
        "name": "Edward Potter",
        "region": "East",
        "total_sales": 13948.0,
        "monthly_breakdown": {
            "Jan": 624.0,
            "Feb": 711.0,
            "Mar": 1093.0,
            "Apr": 1129.0,
            "May": 1832.0,
            "Jun": 1557.0,
            "Jul": 1317.0,
            "Aug": 1244.0,
            "Sep": 1407.0,
            "Oct": 1396.0,
            "Nov": 854.0,
            "Dec": 784.0
        },
        "categories": [
            "ELE",
            "HOM"
        ]
    },
    {
        "name": "Angela Brown",
        "region": "East",
        "total_sales": 16484.0,
        "monthly_breakdown": {
            "Jan": 1393.0,
            "Feb": 1044.0,
            "Mar": 1403.0,
            "Apr": 1364.0,
            "May": 1980.0,
            "Jun": 987.0,
            "Jul": 785.0,
            "Aug": 1474.0,
            "Sep": 1532.0,
            "Oct": 1975.0,
            "Nov": 1715.0,
            "Dec": 832.0
        },
        "categories": [
            "HOM",
            "AUT",
            "TOY",
            "SPR"
        ]
    },
    {
        "name": "Colin Wilson",
        "region": "West",
        "total_sales": 13166.0,
        "monthly_breakdown": {
            "Jan": 1568.0,
            "Feb": 1474.0,
            "Mar": 1037.0,
            "Apr": 629.0,
            "May": 1013.0,
            "Jun": 1209.0,
            "Jul": 546.0,
            "Aug": 1269.0,
            "Sep": 1110.0,
            "Oct": 1564.0,
            "Nov": 656.0,
            "Dec": 1091.0
        },
        "categories": [
            "TOY",
            "BKS",
            "AUT",
            "CLT",
            "ELE"
        ]
    },
    {
        "name": "Todd Pierce",
        "region": "West",
        "total_sales": 14829.0,
        "monthly_breakdown": {
            "Jan": 906.0,
            "Feb": 1476.0,
            "Mar": 1296.0,
            "Apr": 1064.0,
            "May": 997.0,
            "Jun": 668.0,
            "Jul": 1219.0,
            "Aug": 1697.0,
            "Sep": 1026.0,
            "Oct": 1397.0,
            "Nov": 1241.0,
            "Dec": 1842.0
        },
        "categories": [
            "ELE",
            "SPR"
        ]
    },
    {
        "name": "Kathryn Cook",
        "region": "West",
        "total_sales": 14846.0,
        "monthly_breakdown": {
            "Jan": 1939.0,
            "Feb": 1115.0,
            "Mar": 1163.0,
            "Apr": 775.0,
            "May": 1028.0,
            "Jun": 1023.0,
            "Jul": 777.0,
            "Aug": 1662.0,
            "Sep": 848.0,
            "Oct": 964.0,
            "Nov": 1762.0,
            "Dec": 1790.0
        },
        "categories": [
            "FUR",
            "CLT"
        ]
    },
    {
        "name": "Brian Owens",
        "region": "South",
        "total_sales": 13586.0,
        "monthly_breakdown": {
            "Jan": 1557.0,
            "Feb": 1884.0,
            "Mar": 554.0,
            "Apr": 1957.0,
            "May": 1054.0,
            "Jun": 991.0,
            "Jul": 850.0,
            "Aug": 889.0,
            "Sep": 884.0,
            "Oct": 1028.0,
            "Nov": 1327.0,
            "Dec": 611.0
        },
        "categories": [
            "AUT",
            "ELE",
            "FUR",
            "TOY"
        ]
    },
    {
        "name": "Raymond Ramos",
        "region": "East",
        "total_sales": 14619.0,
        "monthly_breakdown": {
            "Jan": 680.0,
            "Feb": 761.0,
            "Mar": 1370.0,
            "Apr": 1079.0,
            "May": 714.0,
            "Jun": 952.0,
            "Jul": 1957.0,
            "Aug": 1840.0,
            "Sep": 1051.0,
            "Oct": 1907.0,
            "Nov": 1593.0,
            "Dec": 715.0
        },
        "categories": [
            "HOM",
            "AUT",
            "SPR",
            "TOY",
            "BKS"
        ]
    },
    {
        "name": "Sydney Peterson",
        "region": "West",
        "total_sales": 16751.0,
        "monthly_breakdown": {
            "Jan": 1675.0,
            "Feb": 1195.0,
            "Mar": 1384.0,
            "Apr": 1165.0,
            "May": 754.0,
            "Jun": 1372.0,
            "Jul": 1701.0,
            "Aug": 1761.0,
            "Sep": 977.0,
            "Oct": 1703.0,
            "Nov": 1598.0,
            "Dec": 1466.0
        },
        "categories": [
            "SPR",
            "HOM",
            "CLT",
            "TOY"
        ]
    },
    {
        "name": "Katherine Williams",
        "region": "North",
        "total_sales": 16497.0,
        "monthly_breakdown": {
            "Jan": 666.0,
            "Feb": 1623.0,
            "Mar": 1712.0,
            "Apr": 1642.0,
            "May": 681.0,
            "Jun": 1660.0,
            "Jul": 1949.0,
            "Aug": 1617.0,
            "Sep": 802.0,
            "Oct": 1123.0,
            "Nov": 1842.0,
            "Dec": 1180.0
        },
        "categories": [
            "FUR"
        ]
    },
    {
        "name": "Veronica Smith",
        "region": "South",
        "total_sales": 15115.0,
        "monthly_breakdown": {
            "Jan": 1081.0,
            "Feb": 1948.0,
            "Mar": 907.0,
            "Apr": 1497.0,
            "May": 585.0,
            "Jun": 1501.0,
            "Jul": 1358.0,
            "Aug": 1091.0,
            "Sep": 1608.0,
            "Oct": 1781.0,
            "Nov": 1179.0,
            "Dec": 579.0
        },
        "categories": [
            "HOM",
            "AUT",
            "TOY",
            "SPR",
            "CLT"
        ]
    },
    {
        "name": "Steven Lane",
        "region": "South",
        "total_sales": 15479.0,
        "monthly_breakdown": {
            "Jan": 830.0,
            "Feb": 1692.0,
            "Mar": 899.0,
            "Apr": 1332.0,
            "May": 1528.0,
            "Jun": 885.0,
            "Jul": 1607.0,
            "Aug": 1657.0,
            "Sep": 1913.0,
            "Oct": 1030.0,
            "Nov": 1248.0,
            "Dec": 858.0
        },
        "categories": [
            "SPR",
            "FUR",
            "ELE",
            "TOY"
        ]
    },
    {
        "name": "Nancy Oconnor",
        "region": "East",
        "total_sales": 18253.0,
        "monthly_breakdown": {
            "Jan": 1577.0,
            "Feb": 1779.0,
            "Mar": 1245.0,
            "Apr": 1894.0,
            "May": 1619.0,
            "Jun": 1821.0,
            "Jul": 769.0,
            "Aug": 1921.0,
            "Sep": 1684.0,
            "Oct": 1242.0,
            "Nov": 1882.0,
            "Dec": 820.0
        },
        "categories": [
            "ELE",
            "BKS"
        ]
    },
    {
        "name": "Casey Anderson",
        "region": "Central",
        "total_sales": 15237.0,
        "monthly_breakdown": {
            "Jan": 1981.0,
            "Feb": 1487.0,
            "Mar": 865.0,
            "Apr": 1764.0,
            "May": 722.0,
            "Jun": 1421.0,
            "Jul": 648.0,
            "Aug": 679.0,
            "Sep": 1796.0,
            "Oct": 1360.0,
            "Nov": 759.0,
            "Dec": 1755.0
        },
        "categories": [
            "FUR",
            "CLT",
            "ELE",
            "HOM"
        ]
    },
    {
        "name": "Ryan Carson",
        "region": "Central",
        "total_sales": 15366.0,
        "monthly_breakdown": {
            "Jan": 1103.0,
            "Feb": 643.0,
            "Mar": 1984.0,
            "Apr": 1044.0,
            "May": 983.0,
            "Jun": 1164.0,
            "Jul": 1709.0,
            "Aug": 1881.0,
            "Sep": 1613.0,
            "Oct": 1273.0,
            "Nov": 1349.0,
            "Dec": 620.0
        },
        "categories": [
            "FUR",
            "AUT",
            "TOY"
        ]
    },
    {
        "name": "Michael Jones",
        "region": "Central",
        "total_sales": 14358.0,
        "monthly_breakdown": {
            "Jan": 1246.0,
            "Feb": 1147.0,
            "Mar": 1407.0,
            "Apr": 1075.0,
            "May": 1802.0,
            "Jun": 1250.0,
            "Jul": 616.0,
            "Aug": 1935.0,
            "Sep": 826.0,
            "Oct": 907.0,
            "Nov": 549.0,
            "Dec": 1598.0
        },
        "categories": [
            "BKS"
        ]
    },
    {
        "name": "Christian Smith",
        "region": "Central",
        "total_sales": 14489.0,
        "monthly_breakdown": {
            "Jan": 797.0,
            "Feb": 1634.0,
            "Mar": 948.0,
            "Apr": 1960.0,
            "May": 880.0,
            "Jun": 1762.0,
            "Jul": 742.0,
            "Aug": 669.0,
            "Sep": 579.0,
            "Oct": 1001.0,
            "Nov": 1987.0,
            "Dec": 1530.0
        },
        "categories": [
            "BKS",
            "TOY",
            "ELE",
            "SPR"
        ]
    },
    {
        "name": "Sophia Rose",
        "region": "North",
        "total_sales": 13651.0,
        "monthly_breakdown": {
            "Jan": 769.0,
            "Feb": 1974.0,
            "Mar": 1096.0,
            "Apr": 1264.0,
            "May": 708.0,
            "Jun": 1136.0,
            "Jul": 531.0,
            "Aug": 1361.0,
            "Sep": 1463.0,
            "Oct": 1107.0,
            "Nov": 1316.0,
            "Dec": 926.0
        },
        "categories": [
            "SPR"
        ]
    },
    {
        "name": "Rebecca Stevens",
        "region": "Central",
        "total_sales": 15615.0,
        "monthly_breakdown": {
            "Jan": 650.0,
            "Feb": 1375.0,
            "Mar": 1219.0,
            "Apr": 831.0,
            "May": 1588.0,
            "Jun": 1940.0,
            "Jul": 1574.0,
            "Aug": 762.0,
            "Sep": 1977.0,
            "Oct": 1516.0,
            "Nov": 1412.0,
            "Dec": 771.0
        },
        "categories": [
            "TOY",
            "FUR"
        ]
    },
    {
        "name": "Karen Nelson",
        "region": "West",
        "total_sales": 14446.0,
        "monthly_breakdown": {
            "Jan": 711.0,
            "Feb": 1725.0,
            "Mar": 1037.0,
            "Apr": 1192.0,
            "May": 534.0,
            "Jun": 746.0,
            "Jul": 1854.0,
            "Aug": 1459.0,
            "Sep": 714.0,
            "Oct": 1813.0,
            "Nov": 692.0,
            "Dec": 1969.0
        },
        "categories": [
            "BKS",
            "HOM",
            "ELE"
        ]
    },
    {
        "name": "Stephanie Bush",
        "region": "South",
        "total_sales": 14933.0,
        "monthly_breakdown": {
            "Jan": 765.0,
            "Feb": 1639.0,
            "Mar": 884.0,
            "Apr": 792.0,
            "May": 1456.0,
            "Jun": 1668.0,
            "Jul": 1016.0,
            "Aug": 1853.0,
            "Sep": 1157.0,
            "Oct": 670.0,
            "Nov": 1769.0,
            "Dec": 1264.0
        },
        "categories": [
            "BKS",
            "ELE",
            "HOM"
        ]
    },
    {
        "name": "Kenneth Campbell",
        "region": "East",
        "total_sales": 14911.0,
        "monthly_breakdown": {
            "Jan": 535.0,
            "Feb": 535.0,
            "Mar": 1667.0,
            "Apr": 1790.0,
            "May": 1280.0,
            "Jun": 1980.0,
            "Jul": 1380.0,
            "Aug": 1542.0,
            "Sep": 891.0,
            "Oct": 651.0,
            "Nov": 1434.0,
            "Dec": 1226.0
        },
        "categories": [
            "FUR",
            "SPR"
        ]
    },
    {
        "name": "Michelle Sawyer",
        "region": "East",
        "total_sales": 14621.0,
        "monthly_breakdown": {
            "Jan": 848.0,
            "Feb": 1585.0,
            "Mar": 941.0,
            "Apr": 1742.0,
            "May": 1690.0,
            "Jun": 1704.0,
            "Jul": 1442.0,
            "Aug": 1196.0,
            "Sep": 1343.0,
            "Oct": 860.0,
            "Nov": 742.0,
            "Dec": 528.0
        },
        "categories": [
            "FUR",
            "SPR",
            "HOM",
            "CLT",
            "TOY"
        ]
    },
    {
        "name": "Rebecca Campbell",
        "region": "South",
        "total_sales": 14943.0,
        "monthly_breakdown": {
            "Jan": 962.0,
            "Feb": 887.0,
            "Mar": 1575.0,
            "Apr": 1751.0,
            "May": 1362.0,
            "Jun": 1393.0,
            "Jul": 1996.0,
            "Aug": 765.0,
            "Sep": 715.0,
            "Oct": 1801.0,
            "Nov": 815.0,
            "Dec": 921.0
        },
        "categories": [
            "HOM",
            "CLT"
        ]
    },
    {
        "name": "Lisa Clark",
        "region": "West",
        "total_sales": 13711.0,
        "monthly_breakdown": {
            "Jan": 1091.0,
            "Feb": 689.0,
            "Mar": 1233.0,
            "Apr": 570.0,
            "May": 1402.0,
            "Jun": 1831.0,
            "Jul": 1038.0,
            "Aug": 1055.0,
            "Sep": 1057.0,
            "Oct": 1733.0,
            "Nov": 1157.0,
            "Dec": 855.0
        },
        "categories": [
            "AUT",
            "BKS"
        ]
    },
    {
        "name": "Cody Webb",
        "region": "East",
        "total_sales": 13421.0,
        "monthly_breakdown": {
            "Jan": 748.0,
            "Feb": 884.0,
            "Mar": 613.0,
            "Apr": 553.0,
            "May": 1284.0,
            "Jun": 1723.0,
            "Jul": 1788.0,
            "Aug": 752.0,
            "Sep": 1704.0,
            "Oct": 1649.0,
            "Nov": 1002.0,
            "Dec": 721.0
        },
        "categories": [
            "CLT",
            "SPR",
            "FUR",
            "BKS",
            "HOM"
        ]
    },
    {
        "name": "Angela Ortiz",
        "region": "Central",
        "total_sales": 12548.0,
        "monthly_breakdown": {
            "Jan": 693.0,
            "Feb": 1006.0,
            "Mar": 1727.0,
            "Apr": 1567.0,
            "May": 1700.0,
            "Jun": 908.0,
            "Jul": 841.0,
            "Aug": 583.0,
            "Sep": 970.0,
            "Oct": 895.0,
            "Nov": 671.0,
            "Dec": 987.0
        },
        "categories": [
            "CLT"
        ]
    },
    {
        "name": "Amy Molina",
        "region": "East",
        "total_sales": 15643.0,
        "monthly_breakdown": {
            "Jan": 863.0,
            "Feb": 1815.0,
            "Mar": 954.0,
            "Apr": 910.0,
            "May": 1826.0,
            "Jun": 1541.0,
            "Jul": 952.0,
            "Aug": 887.0,
            "Sep": 1923.0,
            "Oct": 1729.0,
            "Nov": 1019.0,
            "Dec": 1224.0
        },
        "categories": [
            "SPR",
            "CLT",
            "HOM",
            "ELE",
            "TOY"
        ]
    },
    {
        "name": "Ellen Smith",
        "region": "Central",
        "total_sales": 15242.0,
        "monthly_breakdown": {
            "Jan": 764.0,
            "Feb": 1288.0,
            "Mar": 1995.0,
            "Apr": 1963.0,
            "May": 1568.0,
            "Jun": 561.0,
            "Jul": 1418.0,
            "Aug": 1918.0,
            "Sep": 933.0,
            "Oct": 740.0,
            "Nov": 1487.0,
            "Dec": 607.0
        },
        "categories": [
            "FUR",
            "HOM",
            "TOY",
            "BKS"
        ]
    },
    {
        "name": "Shane Donaldson",
        "region": "South",
        "total_sales": 17216.0,
        "monthly_breakdown": {
            "Jan": 1032.0,
            "Feb": 1507.0,
            "Mar": 1381.0,
            "Apr": 1514.0,
            "May": 884.0,
            "Jun": 1574.0,
            "Jul": 1753.0,
            "Aug": 1723.0,
            "Sep": 1958.0,
            "Oct": 742.0,
            "Nov": 1747.0,
            "Dec": 1401.0
        },
        "categories": [
            "AUT",
            "BKS",
            "SPR",
            "CLT"
        ]
    },
    {
        "name": "Austin Reyes",
        "region": "East",
        "total_sales": 16262.0,
        "monthly_breakdown": {
            "Jan": 899.0,
            "Feb": 1097.0,
            "Mar": 1958.0,
            "Apr": 1858.0,
            "May": 1007.0,
            "Jun": 910.0,
            "Jul": 1746.0,
            "Aug": 1157.0,
            "Sep": 1427.0,
            "Oct": 1844.0,
            "Nov": 636.0,
            "Dec": 1723.0
        },
        "categories": [
            "BKS",
            "CLT",
            "SPR",
            "FUR",
            "AUT"
        ]
    },
    {
        "name": "Sean Jones",
        "region": "North",
        "total_sales": 16593.0,
        "monthly_breakdown": {
            "Jan": 1948.0,
            "Feb": 857.0,
            "Mar": 502.0,
            "Apr": 1904.0,
            "May": 1593.0,
            "Jun": 1569.0,
            "Jul": 1324.0,
            "Aug": 1535.0,
            "Sep": 1981.0,
            "Oct": 882.0,
            "Nov": 961.0,
            "Dec": 1537.0
        },
        "categories": [
            "CLT",
            "HOM",
            "ELE",
            "TOY"
        ]
    },
    {
        "name": "Ruth Coleman",
        "region": "East",
        "total_sales": 13945.0,
        "monthly_breakdown": {
            "Jan": 904.0,
            "Feb": 1315.0,
            "Mar": 998.0,
            "Apr": 770.0,
            "May": 1085.0,
            "Jun": 1099.0,
            "Jul": 743.0,
            "Aug": 1316.0,
            "Sep": 1805.0,
            "Oct": 1444.0,
            "Nov": 1519.0,
            "Dec": 947.0
        },
        "categories": [
            "TOY"
        ]
    },
    {
        "name": "Mark Hardy",
        "region": "North",
        "total_sales": 14646.0,
        "monthly_breakdown": {
            "Jan": 1362.0,
            "Feb": 1847.0,
            "Mar": 1125.0,
            "Apr": 1465.0,
            "May": 1613.0,
            "Jun": 976.0,
            "Jul": 542.0,
            "Aug": 767.0,
            "Sep": 1223.0,
            "Oct": 1231.0,
            "Nov": 1838.0,
            "Dec": 657.0
        },
        "categories": [
            "SPR",
            "FUR",
            "CLT"
        ]
    },
    {
        "name": "Amanda Greer",
        "region": "South",
        "total_sales": 13592.0,
        "monthly_breakdown": {
            "Jan": 699.0,
            "Feb": 1322.0,
            "Mar": 1254.0,
            "Apr": 762.0,
            "May": 564.0,
            "Jun": 1328.0,
            "Jul": 1597.0,
            "Aug": 1222.0,
            "Sep": 991.0,
            "Oct": 1426.0,
            "Nov": 550.0,
            "Dec": 1877.0
        },
        "categories": [
            "HOM",
            "ELE",
            "TOY"
        ]
    },
    {
        "name": "Jason Scott",
        "region": "North",
        "total_sales": 14932.0,
        "monthly_breakdown": {
            "Jan": 898.0,
            "Feb": 1319.0,
            "Mar": 969.0,
            "Apr": 1212.0,
            "May": 1376.0,
            "Jun": 715.0,
            "Jul": 1412.0,
            "Aug": 1608.0,
            "Sep": 1553.0,
            "Oct": 1592.0,
            "Nov": 581.0,
            "Dec": 1697.0
        },
        "categories": [
            "FUR"
        ]
    },
    {
        "name": "Andrew Morgan",
        "region": "North",
        "total_sales": 15684.0,
        "monthly_breakdown": {
            "Jan": 1179.0,
            "Feb": 1606.0,
            "Mar": 1721.0,
            "Apr": 1785.0,
            "May": 592.0,
            "Jun": 1820.0,
            "Jul": 1312.0,
            "Aug": 1429.0,
            "Sep": 841.0,
            "Oct": 1111.0,
            "Nov": 1628.0,
            "Dec": 660.0
        },
        "categories": [
            "FUR",
            "CLT"
        ]
    },
    {
        "name": "Christopher Carlson",
        "region": "West",
        "total_sales": 16292.0,
        "monthly_breakdown": {
            "Jan": 824.0,
            "Feb": 577.0,
            "Mar": 1808.0,
            "Apr": 1380.0,
            "May": 951.0,
            "Jun": 896.0,
            "Jul": 1552.0,
            "Aug": 1904.0,
            "Sep": 1781.0,
            "Oct": 1558.0,
            "Nov": 1403.0,
            "Dec": 1658.0
        },
        "categories": [
            "FUR",
            "CLT"
        ]
    },
    {
        "name": "Marc Floyd",
        "region": "North",
        "total_sales": 14822.0,
        "monthly_breakdown": {
            "Jan": 1691.0,
            "Feb": 1469.0,
            "Mar": 1805.0,
            "Apr": 1974.0,
            "May": 938.0,
            "Jun": 953.0,
            "Jul": 721.0,
            "Aug": 991.0,
            "Sep": 549.0,
            "Oct": 1313.0,
            "Nov": 1085.0,
            "Dec": 1333.0
        },
        "categories": [
            "AUT",
            "SPR",
            "FUR",
            "CLT"
        ]
    },
    {
        "name": "Robert Ray",
        "region": "East",
        "total_sales": 15048.0,
        "monthly_breakdown": {
            "Jan": 893.0,
            "Feb": 1545.0,
            "Mar": 1407.0,
            "Apr": 533.0,
            "May": 1478.0,
            "Jun": 1466.0,
            "Jul": 550.0,
            "Aug": 625.0,
            "Sep": 1781.0,
            "Oct": 1336.0,
            "Nov": 1842.0,
            "Dec": 1592.0
        },
        "categories": [
            "CLT",
            "ELE",
            "AUT",
            "HOM",
            "FUR"
        ]
    },
    {
        "name": "Michelle Gates",
        "region": "West",
        "total_sales": 14528.0,
        "monthly_breakdown": {
            "Jan": 1946.0,
            "Feb": 988.0,
            "Mar": 1566.0,
            "Apr": 1922.0,
            "May": 1860.0,
            "Jun": 577.0,
            "Jul": 649.0,
            "Aug": 1859.0,
            "Sep": 538.0,
            "Oct": 894.0,
            "Nov": 620.0,
            "Dec": 1109.0
        },
        "categories": [
            "CLT",
            "TOY",
            "HOM",
            "ELE",
            "SPR"
        ]
    },
    {
        "name": "Raymond Merritt",
        "region": "East",
        "total_sales": 15341.0,
        "monthly_breakdown": {
            "Jan": 1916.0,
            "Feb": 1758.0,
            "Mar": 1496.0,
            "Apr": 1788.0,
            "May": 1935.0,
            "Jun": 871.0,
            "Jul": 651.0,
            "Aug": 801.0,
            "Sep": 722.0,
            "Oct": 1230.0,
            "Nov": 627.0,
            "Dec": 1546.0
        },
        "categories": [
            "BKS",
            "AUT",
            "TOY"
        ]
    },
    {
        "name": "Michael English",
        "region": "Central",
        "total_sales": 16200.0,
        "monthly_breakdown": {
            "Jan": 1363.0,
            "Feb": 1897.0,
            "Mar": 778.0,
            "Apr": 1156.0,
            "May": 1683.0,
            "Jun": 1419.0,
            "Jul": 1268.0,
            "Aug": 988.0,
            "Sep": 1432.0,
            "Oct": 1512.0,
            "Nov": 715.0,
            "Dec": 1989.0
        },
        "categories": [
            "CLT"
        ]
    },
    {
        "name": "John Moore",
        "region": "South",
        "total_sales": 14700.0,
        "monthly_breakdown": {
            "Jan": 1796.0,
            "Feb": 610.0,
            "Mar": 987.0,
            "Apr": 1604.0,
            "May": 1771.0,
            "Jun": 1846.0,
            "Jul": 1905.0,
            "Aug": 959.0,
            "Sep": 649.0,
            "Oct": 523.0,
            "Nov": 1151.0,
            "Dec": 899.0
        },
        "categories": [
            "ELE"
        ]
    },
    {
        "name": "Suzanne Richardson",
        "region": "West",
        "total_sales": 16606.0,
        "monthly_breakdown": {
            "Jan": 1912.0,
            "Feb": 1251.0,
            "Mar": 1968.0,
            "Apr": 520.0,
            "May": 1164.0,
            "Jun": 1709.0,
            "Jul": 1874.0,
            "Aug": 1942.0,
            "Sep": 944.0,
            "Oct": 1483.0,
            "Nov": 809.0,
            "Dec": 1030.0
        },
        "categories": [
            "SPR",
            "CLT",
            "FUR",
            "ELE",
            "AUT"
        ]
    },
    {
        "name": "Sheila Young",
        "region": "West",
        "total_sales": 17910.0,
        "monthly_breakdown": {
            "Jan": 1534.0,
            "Feb": 1913.0,
            "Mar": 1670.0,
            "Apr": 1026.0,
            "May": 1841.0,
            "Jun": 1884.0,
            "Jul": 980.0,
            "Aug": 1888.0,
            "Sep": 1858.0,
            "Oct": 905.0,
            "Nov": 1038.0,
            "Dec": 1373.0
        },
        "categories": [
            "SPR",
            "AUT"
        ]
    },
    {
        "name": "Melissa Morton",
        "region": "South",
        "total_sales": 14808.0,
        "monthly_breakdown": {
            "Jan": 1395.0,
            "Feb": 1208.0,
            "Mar": 972.0,
            "Apr": 1509.0,
            "May": 1449.0,
            "Jun": 1286.0,
            "Jul": 619.0,
            "Aug": 1926.0,
            "Sep": 711.0,
            "Oct": 1221.0,
            "Nov": 901.0,
            "Dec": 1611.0
        },
        "categories": [
            "SPR",
            "TOY"
        ]
    },
    {
        "name": "Philip Lee",
        "region": "South",
        "total_sales": 15292.0,
        "monthly_breakdown": {
            "Jan": 1408.0,
            "Feb": 729.0,
            "Mar": 1158.0,
            "Apr": 567.0,
            "May": 1922.0,
            "Jun": 1048.0,
            "Jul": 693.0,
            "Aug": 1955.0,
            "Sep": 892.0,
            "Oct": 1623.0,
            "Nov": 1704.0,
            "Dec": 1593.0
        },
        "categories": [
            "SPR",
            "AUT",
            "FUR",
            "TOY",
            "HOM"
        ]
    },
    {
        "name": "Douglas Sandoval",
        "region": "North",
        "total_sales": 13872.0,
        "monthly_breakdown": {
            "Jan": 1259.0,
            "Feb": 763.0,
            "Mar": 679.0,
            "Apr": 1969.0,
            "May": 1107.0,
            "Jun": 1385.0,
            "Jul": 1080.0,
            "Aug": 1290.0,
            "Sep": 1250.0,
            "Oct": 534.0,
            "Nov": 1727.0,
            "Dec": 829.0
        },
        "categories": [
            "BKS"
        ]
    },
    {
        "name": "Jennifer Turner",
        "region": "South",
        "total_sales": 16990.0,
        "monthly_breakdown": {
            "Jan": 1169.0,
            "Feb": 967.0,
            "Mar": 1996.0,
            "Apr": 1288.0,
            "May": 1552.0,
            "Jun": 1380.0,
            "Jul": 718.0,
            "Aug": 1062.0,
            "Sep": 1918.0,
            "Oct": 1765.0,
            "Nov": 1968.0,
            "Dec": 1207.0
        },
        "categories": [
            "ELE"
        ]
    },
    {
        "name": "Jennifer Salazar",
        "region": "North",
        "total_sales": 13577.0,
        "monthly_breakdown": {
            "Jan": 654.0,
            "Feb": 1367.0,
            "Mar": 1222.0,
            "Apr": 778.0,
            "May": 912.0,
            "Jun": 1804.0,
            "Jul": 889.0,
            "Aug": 1600.0,
            "Sep": 829.0,
            "Oct": 552.0,
            "Nov": 1934.0,
            "Dec": 1036.0
        },
        "categories": [
            "SPR",
            "BKS",
            "TOY",
            "AUT",
            "HOM"
        ]
    },
    {
        "name": "Alan Adams",
        "region": "South",
        "total_sales": 16188.0,
        "monthly_breakdown": {
            "Jan": 1851.0,
            "Feb": 628.0,
            "Mar": 1848.0,
            "Apr": 1309.0,
            "May": 1237.0,
            "Jun": 1431.0,
            "Jul": 1265.0,
            "Aug": 1554.0,
            "Sep": 1756.0,
            "Oct": 1029.0,
            "Nov": 804.0,
            "Dec": 1476.0
        },
        "categories": [
            "CLT",
            "ELE"
        ]
    },
    {
        "name": "Suzanne Smith",
        "region": "North",
        "total_sales": 12465.0,
        "monthly_breakdown": {
            "Jan": 998.0,
            "Feb": 947.0,
            "Mar": 569.0,
            "Apr": 1667.0,
            "May": 1431.0,
            "Jun": 602.0,
            "Jul": 1472.0,
            "Aug": 582.0,
            "Sep": 1384.0,
            "Oct": 1402.0,
            "Nov": 910.0,
            "Dec": 501.0
        },
        "categories": [
            "CLT",
            "BKS"
        ]
    },
    {
        "name": "Christine Garcia",
        "region": "South",
        "total_sales": 17154.0,
        "monthly_breakdown": {
            "Jan": 716.0,
            "Feb": 1227.0,
            "Mar": 1287.0,
            "Apr": 1783.0,
            "May": 1500.0,
            "Jun": 1664.0,
            "Jul": 780.0,
            "Aug": 903.0,
            "Sep": 1960.0,
            "Oct": 1838.0,
            "Nov": 1976.0,
            "Dec": 1520.0
        },
        "categories": [
            "SPR",
            "ELE",
            "TOY",
            "CLT"
        ]
    },
    {
        "name": "Deborah Fox",
        "region": "East",
        "total_sales": 14802.0,
        "monthly_breakdown": {
            "Jan": 1542.0,
            "Feb": 997.0,
            "Mar": 968.0,
            "Apr": 1716.0,
            "May": 721.0,
            "Jun": 640.0,
            "Jul": 1887.0,
            "Aug": 1976.0,
            "Sep": 836.0,
            "Oct": 1619.0,
            "Nov": 881.0,
            "Dec": 1019.0
        },
        "categories": [
            "AUT",
            "HOM"
        ]
    },
    {
        "name": "Shelby Martin",
        "region": "Central",
        "total_sales": 16978.0,
        "monthly_breakdown": {
            "Jan": 1658.0,
            "Feb": 1206.0,
            "Mar": 1236.0,
            "Apr": 1870.0,
            "May": 1741.0,
            "Jun": 1297.0,
            "Jul": 1145.0,
            "Aug": 845.0,
            "Sep": 527.0,
            "Oct": 1746.0,
            "Nov": 1891.0,
            "Dec": 1816.0
        },
        "categories": [
            "ELE",
            "BKS",
            "CLT"
        ]
    },
    {
        "name": "George Summers",
        "region": "West",
        "total_sales": 14794.0,
        "monthly_breakdown": {
            "Jan": 1605.0,
            "Feb": 702.0,
            "Mar": 1673.0,
            "Apr": 1237.0,
            "May": 651.0,
            "Jun": 975.0,
            "Jul": 1902.0,
            "Aug": 1891.0,
            "Sep": 511.0,
            "Oct": 700.0,
            "Nov": 1590.0,
            "Dec": 1357.0
        },
        "categories": [
            "CLT",
            "AUT",
            "FUR",
            "SPR"
        ]
    },
    {
        "name": "Donald Reed",
        "region": "Central",
        "total_sales": 16186.0,
        "monthly_breakdown": {
            "Jan": 1431.0,
            "Feb": 1182.0,
            "Mar": 1475.0,
            "Apr": 1756.0,
            "May": 1999.0,
            "Jun": 1610.0,
            "Jul": 1541.0,
            "Aug": 581.0,
            "Sep": 816.0,
            "Oct": 1398.0,
            "Nov": 1479.0,
            "Dec": 918.0
        },
        "categories": [
            "BKS"
        ]
    },
    {
        "name": "Paul Velasquez",
        "region": "East",
        "total_sales": 13736.0,
        "monthly_breakdown": {
            "Jan": 945.0,
            "Feb": 1462.0,
            "Mar": 1790.0,
            "Apr": 724.0,
            "May": 1223.0,
            "Jun": 917.0,
            "Jul": 1315.0,
            "Aug": 743.0,
            "Sep": 1231.0,
            "Oct": 1628.0,
            "Nov": 1020.0,
            "Dec": 738.0
        },
        "categories": [
            "SPR",
            "BKS"
        ]
    },
    {
        "name": "Lynn Smith",
        "region": "North",
        "total_sales": 17054.0,
        "monthly_breakdown": {
            "Jan": 1264.0,
            "Feb": 1299.0,
            "Mar": 1280.0,
            "Apr": 1990.0,
            "May": 1608.0,
            "Jun": 1591.0,
            "Jul": 1000.0,
            "Aug": 1300.0,
            "Sep": 1823.0,
            "Oct": 1322.0,
            "Nov": 1133.0,
            "Dec": 1444.0
        },
        "categories": [
            "SPR",
            "AUT",
            "TOY",
            "HOM"
        ]
    },
    {
        "name": "Christine Espinoza",
        "region": "West",
        "total_sales": 15919.0,
        "monthly_breakdown": {
            "Jan": 901.0,
            "Feb": 1281.0,
            "Mar": 1269.0,
            "Apr": 1709.0,
            "May": 1846.0,
            "Jun": 740.0,
            "Jul": 1625.0,
            "Aug": 1546.0,
            "Sep": 600.0,
            "Oct": 1119.0,
            "Nov": 1407.0,
            "Dec": 1876.0
        },
        "categories": [
            "AUT",
            "BKS",
            "CLT"
        ]
    },
    {
        "name": "Cynthia Avery",
        "region": "Central",
        "total_sales": 15953.0,
        "monthly_breakdown": {
            "Jan": 896.0,
            "Feb": 1830.0,
            "Mar": 1466.0,
            "Apr": 1659.0,
            "May": 1416.0,
            "Jun": 1903.0,
            "Jul": 883.0,
            "Aug": 832.0,
            "Sep": 888.0,
            "Oct": 1249.0,
            "Nov": 1924.0,
            "Dec": 1007.0
        },
        "categories": [
            "AUT",
            "TOY"
        ]
    },
    {
        "name": "Alexis Garcia",
        "region": "Central",
        "total_sales": 12901.0,
        "monthly_breakdown": {
            "Jan": 1961.0,
            "Feb": 996.0,
            "Mar": 622.0,
            "Apr": 1645.0,
            "May": 532.0,
            "Jun": 641.0,
            "Jul": 1888.0,
            "Aug": 1711.0,
            "Sep": 1021.0,
            "Oct": 623.0,
            "Nov": 573.0,
            "Dec": 688.0
        },
        "categories": [
            "AUT"
        ]
    },
    {
        "name": "Kimberly Gallagher",
        "region": "North",
        "total_sales": 16659.0,
        "monthly_breakdown": {
            "Jan": 1521.0,
            "Feb": 1133.0,
            "Mar": 1810.0,
            "Apr": 1888.0,
            "May": 1246.0,
            "Jun": 1269.0,
            "Jul": 529.0,
            "Aug": 1892.0,
            "Sep": 1704.0,
            "Oct": 730.0,
            "Nov": 1911.0,
            "Dec": 1026.0
        },
        "categories": [
            "FUR",
            "AUT",
            "BKS"
        ]
    },
    {
        "name": "Alex Kennedy",
        "region": "South",
        "total_sales": 15118.0,
        "monthly_breakdown": {
            "Jan": 1656.0,
            "Feb": 1935.0,
            "Mar": 1382.0,
            "Apr": 668.0,
            "May": 1489.0,
            "Jun": 969.0,
            "Jul": 1585.0,
            "Aug": 1503.0,
            "Sep": 530.0,
            "Oct": 933.0,
            "Nov": 1419.0,
            "Dec": 1049.0
        },
        "categories": [
            "HOM",
            "BKS",
            "TOY"
        ]
    },
    {
        "name": "Brenda Kent",
        "region": "West",
        "total_sales": 15417.0,
        "monthly_breakdown": {
            "Jan": 1265.0,
            "Feb": 1165.0,
            "Mar": 1382.0,
            "Apr": 1832.0,
            "May": 1152.0,
            "Jun": 1065.0,
            "Jul": 1206.0,
            "Aug": 911.0,
            "Sep": 1233.0,
            "Oct": 1709.0,
            "Nov": 1737.0,
            "Dec": 760.0
        },
        "categories": [
            "HOM",
            "BKS"
        ]
    },
    {
        "name": "Ashley White",
        "region": "Central",
        "total_sales": 15209.0,
        "monthly_breakdown": {
            "Jan": 1292.0,
            "Feb": 1351.0,
            "Mar": 1317.0,
            "Apr": 899.0,
            "May": 1569.0,
            "Jun": 639.0,
            "Jul": 517.0,
            "Aug": 1732.0,
            "Sep": 1805.0,
            "Oct": 1533.0,
            "Nov": 815.0,
            "Dec": 1740.0
        },
        "categories": [
            "HOM",
            "FUR",
            "SPR",
            "BKS"
        ]
    },
    {
        "name": "Ryan Smith",
        "region": "Central",
        "total_sales": 14878.0,
        "monthly_breakdown": {
            "Jan": 619.0,
            "Feb": 970.0,
            "Mar": 1417.0,
            "Apr": 1904.0,
            "May": 1012.0,
            "Jun": 548.0,
            "Jul": 1685.0,
            "Aug": 1242.0,
            "Sep": 917.0,
            "Oct": 1829.0,
            "Nov": 1613.0,
            "Dec": 1122.0
        },
        "categories": [
            "HOM"
        ]
    },
    {
        "name": "Stacy Russo",
        "region": "East",
        "total_sales": 16451.0,
        "monthly_breakdown": {
            "Jan": 547.0,
            "Feb": 701.0,
            "Mar": 1833.0,
            "Apr": 1973.0,
            "May": 1324.0,
            "Jun": 1358.0,
            "Jul": 1664.0,
            "Aug": 675.0,
            "Sep": 1979.0,
            "Oct": 1632.0,
            "Nov": 1894.0,
            "Dec": 871.0
        },
        "categories": [
            "FUR",
            "BKS"
        ]
    },
    {
        "name": "William White",
        "region": "North",
        "total_sales": 14032.0,
        "monthly_breakdown": {
            "Jan": 1378.0,
            "Feb": 844.0,
            "Mar": 696.0,
            "Apr": 1285.0,
            "May": 1788.0,
            "Jun": 692.0,
            "Jul": 855.0,
            "Aug": 1894.0,
            "Sep": 1035.0,
            "Oct": 1263.0,
            "Nov": 1089.0,
            "Dec": 1213.0
        },
        "categories": [
            "AUT"
        ]
    },
    {
        "name": "Mrs. Ana Wong",
        "region": "North",
        "total_sales": 14178.0,
        "monthly_breakdown": {
            "Jan": 1665.0,
            "Feb": 686.0,
            "Mar": 1303.0,
            "Apr": 1811.0,
            "May": 713.0,
            "Jun": 527.0,
            "Jul": 1921.0,
            "Aug": 1258.0,
            "Sep": 1272.0,
            "Oct": 787.0,
            "Nov": 669.0,
            "Dec": 1566.0
        },
        "categories": [
            "FUR",
            "ELE"
        ]
    },
    {
        "name": "Bryan Garcia",
        "region": "East",
        "total_sales": 12792.0,
        "monthly_breakdown": {
            "Jan": 1928.0,
            "Feb": 741.0,
            "Mar": 689.0,
            "Apr": 639.0,
            "May": 686.0,
            "Jun": 1097.0,
            "Jul": 1620.0,
            "Aug": 741.0,
            "Sep": 1033.0,
            "Oct": 1132.0,
            "Nov": 1621.0,
            "Dec": 865.0
        },
        "categories": [
            "ELE",
            "BKS",
            "TOY"
        ]
    },
    {
        "name": "Brianna Ward",
        "region": "North",
        "total_sales": 15714.0,
        "monthly_breakdown": {
            "Jan": 839.0,
            "Feb": 1892.0,
            "Mar": 1570.0,
            "Apr": 1139.0,
            "May": 687.0,
            "Jun": 1374.0,
            "Jul": 1248.0,
            "Aug": 1053.0,
            "Sep": 835.0,
            "Oct": 1855.0,
            "Nov": 1598.0,
            "Dec": 1624.0
        },
        "categories": [
            "AUT"
        ]
    },
    {
        "name": "Nichole Holt",
        "region": "North",
        "total_sales": 13831.0,
        "monthly_breakdown": {
            "Jan": 700.0,
            "Feb": 1585.0,
            "Mar": 668.0,
            "Apr": 1264.0,
            "May": 1940.0,
            "Jun": 1206.0,
            "Jul": 1636.0,
            "Aug": 581.0,
            "Sep": 1866.0,
            "Oct": 901.0,
            "Nov": 941.0,
            "Dec": 543.0
        },
        "categories": [
            "FUR",
            "HOM"
        ]
    },
    {
        "name": "Karina Ward MD",
        "region": "Central",
        "total_sales": 16592.0,
        "monthly_breakdown": {
            "Jan": 881.0,
            "Feb": 1825.0,
            "Mar": 889.0,
            "Apr": 1583.0,
            "May": 1747.0,
            "Jun": 1428.0,
            "Jul": 1402.0,
            "Aug": 1735.0,
            "Sep": 1678.0,
            "Oct": 1322.0,
            "Nov": 827.0,
            "Dec": 1275.0
        },
        "categories": [
            "BKS"
        ]
    },
    {
        "name": "Joseph Johnson",
        "region": "South",
        "total_sales": 13777.0,
        "monthly_breakdown": {
            "Jan": 658.0,
            "Feb": 593.0,
            "Mar": 811.0,
            "Apr": 704.0,
            "May": 1673.0,
            "Jun": 1215.0,
            "Jul": 1701.0,
            "Aug": 621.0,
            "Sep": 1786.0,
            "Oct": 509.0,
            "Nov": 1733.0,
            "Dec": 1773.0
        },
        "categories": [
            "SPR",
            "CLT",
            "BKS"
        ]
    },
    {
        "name": "Alicia Gillespie",
        "region": "East",
        "total_sales": 14395.0,
        "monthly_breakdown": {
            "Jan": 1575.0,
            "Feb": 568.0,
            "Mar": 1798.0,
            "Apr": 1513.0,
            "May": 1435.0,
            "Jun": 1345.0,
            "Jul": 921.0,
            "Aug": 930.0,
            "Sep": 672.0,
            "Oct": 1024.0,
            "Nov": 1924.0,
            "Dec": 690.0
        },
        "categories": [
            "SPR",
            "ELE",
            "AUT"
        ]
    },
    {
        "name": "Jeremy Black",
        "region": "West",
        "total_sales": 13988.0,
        "monthly_breakdown": {
            "Jan": 1145.0,
            "Feb": 651.0,
            "Mar": 999.0,
            "Apr": 1598.0,
            "May": 641.0,
            "Jun": 1471.0,
            "Jul": 775.0,
            "Aug": 574.0,
            "Sep": 637.0,
            "Oct": 1661.0,
            "Nov": 1874.0,
            "Dec": 1962.0
        },
        "categories": [
            "ELE",
            "TOY",
            "CLT",
            "SPR"
        ]
    },
    {
        "name": "Russell Hernandez",
        "region": "South",
        "total_sales": 15771.0,
        "monthly_breakdown": {
            "Jan": 1880.0,
            "Feb": 798.0,
            "Mar": 1824.0,
            "Apr": 1750.0,
            "May": 1103.0,
            "Jun": 1471.0,
            "Jul": 925.0,
            "Aug": 1450.0,
            "Sep": 1125.0,
            "Oct": 808.0,
            "Nov": 1738.0,
            "Dec": 899.0
        },
        "categories": [
            "SPR"
        ]
    },
    {
        "name": "Lindsay Christian",
        "region": "North",
        "total_sales": 15724.0,
        "monthly_breakdown": {
            "Jan": 1373.0,
            "Feb": 1371.0,
            "Mar": 1332.0,
            "Apr": 913.0,
            "May": 854.0,
            "Jun": 1528.0,
            "Jul": 1343.0,
            "Aug": 1715.0,
            "Sep": 1553.0,
            "Oct": 781.0,
            "Nov": 1229.0,
            "Dec": 1732.0
        },
        "categories": [
            "HOM",
            "TOY",
            "CLT",
            "SPR",
            "ELE"
        ]
    },
    {
        "name": "Steven Thomas",
        "region": "West",
        "total_sales": 15602.0,
        "monthly_breakdown": {
            "Jan": 1166.0,
            "Feb": 1720.0,
            "Mar": 1130.0,
            "Apr": 1941.0,
            "May": 623.0,
            "Jun": 1772.0,
            "Jul": 812.0,
            "Aug": 1860.0,
            "Sep": 592.0,
            "Oct": 1535.0,
            "Nov": 1618.0,
            "Dec": 833.0
        },
        "categories": [
            "FUR",
            "HOM",
            "SPR"
        ]
    },
    {
        "name": "Helen Wagner",
        "region": "Central",
        "total_sales": 14211.0,
        "monthly_breakdown": {
            "Jan": 1452.0,
            "Feb": 1503.0,
            "Mar": 532.0,
            "Apr": 1352.0,
            "May": 758.0,
            "Jun": 1192.0,
            "Jul": 1035.0,
            "Aug": 568.0,
            "Sep": 967.0,
            "Oct": 1907.0,
            "Nov": 1392.0,
            "Dec": 1553.0
        },
        "categories": [
            "CLT",
            "AUT",
            "SPR",
            "HOM",
            "TOY"
        ]
    },
    {
        "name": "Judith Craig",
        "region": "North",
        "total_sales": 17124.0,
        "monthly_breakdown": {
            "Jan": 1319.0,
            "Feb": 1619.0,
            "Mar": 1663.0,
            "Apr": 1673.0,
            "May": 1373.0,
            "Jun": 1657.0,
            "Jul": 797.0,
            "Aug": 1687.0,
            "Sep": 1170.0,
            "Oct": 1601.0,
            "Nov": 1690.0,
            "Dec": 875.0
        },
        "categories": [
            "AUT",
            "FUR",
            "BKS",
            "TOY"
        ]
    },
    {
        "name": "Mrs. Lisa Mora",
        "region": "North",
        "total_sales": 16629.0,
        "monthly_breakdown": {
            "Jan": 1948.0,
            "Feb": 1569.0,
            "Mar": 579.0,
            "Apr": 1120.0,
            "May": 1850.0,
            "Jun": 1921.0,
            "Jul": 1102.0,
            "Aug": 754.0,
            "Sep": 1624.0,
            "Oct": 1545.0,
            "Nov": 1029.0,
            "Dec": 1588.0
        },
        "categories": [
            "HOM",
            "SPR"
        ]
    },
    {
        "name": "Michael Rice",
        "region": "Central",
        "total_sales": 13017.0,
        "monthly_breakdown": {
            "Jan": 1124.0,
            "Feb": 948.0,
            "Mar": 802.0,
            "Apr": 1693.0,
            "May": 803.0,
            "Jun": 1542.0,
            "Jul": 1309.0,
            "Aug": 1394.0,
            "Sep": 507.0,
            "Oct": 1309.0,
            "Nov": 1069.0,
            "Dec": 517.0
        },
        "categories": [
            "SPR",
            "FUR",
            "ELE"
        ]
    },
    {
        "name": "Thomas Francis",
        "region": "Central",
        "total_sales": 15117.0,
        "monthly_breakdown": {
            "Jan": 1551.0,
            "Feb": 992.0,
            "Mar": 1323.0,
            "Apr": 1214.0,
            "May": 760.0,
            "Jun": 1655.0,
            "Jul": 1876.0,
            "Aug": 833.0,
            "Sep": 790.0,
            "Oct": 1167.0,
            "Nov": 1646.0,
            "Dec": 1310.0
        },
        "categories": [
            "HOM",
            "ELE"
        ]
    },
    {
        "name": "Sandra Newton",
        "region": "South",
        "total_sales": 14559.0,
        "monthly_breakdown": {
            "Jan": 1425.0,
            "Feb": 1312.0,
            "Mar": 736.0,
            "Apr": 1905.0,
            "May": 1363.0,
            "Jun": 936.0,
            "Jul": 692.0,
            "Aug": 1109.0,
            "Sep": 1377.0,
            "Oct": 555.0,
            "Nov": 1504.0,
            "Dec": 1645.0
        },
        "categories": [
            "ELE",
            "HOM"
        ]
    },
    {
        "name": "Heather Barnett",
        "region": "West",
        "total_sales": 15060.0,
        "monthly_breakdown": {
            "Jan": 1114.0,
            "Feb": 1786.0,
            "Mar": 1034.0,
            "Apr": 1222.0,
            "May": 813.0,
            "Jun": 1972.0,
            "Jul": 987.0,
            "Aug": 1860.0,
            "Sep": 1468.0,
            "Oct": 1167.0,
            "Nov": 875.0,
            "Dec": 762.0
        },
        "categories": [
            "AUT",
            "TOY",
            "HOM",
            "BKS",
            "CLT"
        ]
    },
    {
        "name": "Vincent Jensen",
        "region": "North",
        "total_sales": 16045.0,
        "monthly_breakdown": {
            "Jan": 1025.0,
            "Feb": 1704.0,
            "Mar": 1490.0,
            "Apr": 1017.0,
            "May": 730.0,
            "Jun": 977.0,
            "Jul": 1782.0,
            "Aug": 1239.0,
            "Sep": 1492.0,
            "Oct": 1047.0,
            "Nov": 1858.0,
            "Dec": 1684.0
        },
        "categories": [
            "AUT",
            "CLT",
            "ELE"
        ]
    },
    {
        "name": "Lauren Gonzalez",
        "region": "West",
        "total_sales": 11782.0,
        "monthly_breakdown": {
            "Jan": 617.0,
            "Feb": 649.0,
            "Mar": 980.0,
            "Apr": 1864.0,
            "May": 535.0,
            "Jun": 580.0,
            "Jul": 1152.0,
            "Aug": 1040.0,
            "Sep": 1204.0,
            "Oct": 1046.0,
            "Nov": 1253.0,
            "Dec": 862.0
        },
        "categories": [
            "CLT",
            "HOM",
            "AUT",
            "TOY"
        ]
    },
    {
        "name": "Dr. Andrea Trujillo",
        "region": "West",
        "total_sales": 13818.0,
        "monthly_breakdown": {
            "Jan": 1429.0,
            "Feb": 1510.0,
            "Mar": 544.0,
            "Apr": 1183.0,
            "May": 789.0,
            "Jun": 1463.0,
            "Jul": 1040.0,
            "Aug": 1371.0,
            "Sep": 1014.0,
            "Oct": 1256.0,
            "Nov": 1618.0,
            "Dec": 601.0
        },
        "categories": [
            "BKS",
            "AUT",
            "CLT",
            "HOM"
        ]
    },
    {
        "name": "Joshua Cline",
        "region": "South",
        "total_sales": 15900.0,
        "monthly_breakdown": {
            "Jan": 983.0,
            "Feb": 1347.0,
            "Mar": 1636.0,
            "Apr": 1531.0,
            "May": 1532.0,
            "Jun": 593.0,
            "Jul": 694.0,
            "Aug": 1462.0,
            "Sep": 1010.0,
            "Oct": 1929.0,
            "Nov": 1345.0,
            "Dec": 1838.0
        },
        "categories": [
            "AUT",
            "TOY"
        ]
    },
    {
        "name": "Ashley Gibson",
        "region": "East",
        "total_sales": 17670.0,
        "monthly_breakdown": {
            "Jan": 1601.0,
            "Feb": 1457.0,
            "Mar": 1429.0,
            "Apr": 1623.0,
            "May": 1678.0,
            "Jun": 1979.0,
            "Jul": 1568.0,
            "Aug": 1299.0,
            "Sep": 1134.0,
            "Oct": 1304.0,
            "Nov": 997.0,
            "Dec": 1601.0
        },
        "categories": [
            "CLT",
            "HOM",
            "TOY",
            "AUT",
            "BKS"
        ]
    },
    {
        "name": "Jordan Mitchell",
        "region": "Central",
        "total_sales": 14855.0,
        "monthly_breakdown": {
            "Jan": 1794.0,
            "Feb": 1844.0,
            "Mar": 1616.0,
            "Apr": 611.0,
            "May": 1828.0,
            "Jun": 1237.0,
            "Jul": 792.0,
            "Aug": 726.0,
            "Sep": 691.0,
            "Oct": 1446.0,
            "Nov": 1692.0,
            "Dec": 578.0
        },
        "categories": [
            "SPR",
            "ELE",
            "AUT",
            "HOM"
        ]
    },
    {
        "name": "Robert Bentley",
        "region": "North",
        "total_sales": 14742.0,
        "monthly_breakdown": {
            "Jan": 1601.0,
            "Feb": 902.0,
            "Mar": 1716.0,
            "Apr": 1106.0,
            "May": 1105.0,
            "Jun": 1028.0,
            "Jul": 1906.0,
            "Aug": 867.0,
            "Sep": 1037.0,
            "Oct": 1388.0,
            "Nov": 738.0,
            "Dec": 1348.0
        },
        "categories": [
            "ELE",
            "HOM"
        ]
    },
    {
        "name": "Alison Hood",
        "region": "South",
        "total_sales": 17277.0,
        "monthly_breakdown": {
            "Jan": 1301.0,
            "Feb": 1876.0,
            "Mar": 1284.0,
            "Apr": 1943.0,
            "May": 1782.0,
            "Jun": 1337.0,
            "Jul": 661.0,
            "Aug": 1960.0,
            "Sep": 720.0,
            "Oct": 1042.0,
            "Nov": 1585.0,
            "Dec": 1786.0
        },
        "categories": [
            "SPR",
            "FUR",
            "CLT",
            "BKS"
        ]
    },
    {
        "name": "Amanda Miranda",
        "region": "South",
        "total_sales": 12589.0,
        "monthly_breakdown": {
            "Jan": 1385.0,
            "Feb": 531.0,
            "Mar": 580.0,
            "Apr": 1700.0,
            "May": 1132.0,
            "Jun": 1908.0,
            "Jul": 1317.0,
            "Aug": 1504.0,
            "Sep": 507.0,
            "Oct": 618.0,
            "Nov": 633.0,
            "Dec": 774.0
        },
        "categories": [
            "FUR",
            "HOM",
            "CLT",
            "SPR"
        ]
    },
    {
        "name": "Leon Valdez",
        "region": "South",
        "total_sales": 16752.0,
        "monthly_breakdown": {
            "Jan": 699.0,
            "Feb": 1402.0,
            "Mar": 1391.0,
            "Apr": 1467.0,
            "May": 892.0,
            "Jun": 1374.0,
            "Jul": 1988.0,
            "Aug": 1147.0,
            "Sep": 1986.0,
            "Oct": 1519.0,
            "Nov": 1296.0,
            "Dec": 1591.0
        },
        "categories": [
            "SPR",
            "BKS",
            "HOM"
        ]
    },
    {
        "name": "Charles Johnson",
        "region": "West",
        "total_sales": 17550.0,
        "monthly_breakdown": {
            "Jan": 1626.0,
            "Feb": 1625.0,
            "Mar": 1648.0,
            "Apr": 1942.0,
            "May": 1397.0,
            "Jun": 1595.0,
            "Jul": 1839.0,
            "Aug": 1728.0,
            "Sep": 728.0,
            "Oct": 1519.0,
            "Nov": 735.0,
            "Dec": 1168.0
        },
        "categories": [
            "TOY",
            "BKS",
            "SPR",
            "FUR",
            "HOM"
        ]
    },
    {
        "name": "Dana Ferguson",
        "region": "Central",
        "total_sales": 16356.0,
        "monthly_breakdown": {
            "Jan": 1750.0,
            "Feb": 1219.0,
            "Mar": 1021.0,
            "Apr": 1320.0,
            "May": 1229.0,
            "Jun": 1769.0,
            "Jul": 1961.0,
            "Aug": 821.0,
            "Sep": 713.0,
            "Oct": 1769.0,
            "Nov": 1092.0,
            "Dec": 1692.0
        },
        "categories": [
            "TOY",
            "FUR",
            "HOM"
        ]
    },
    {
        "name": "Samantha Williams",
        "region": "East",
        "total_sales": 13647.0,
        "monthly_breakdown": {
            "Jan": 1130.0,
            "Feb": 1434.0,
            "Mar": 530.0,
            "Apr": 1443.0,
            "May": 700.0,
            "Jun": 1446.0,
            "Jul": 768.0,
            "Aug": 1422.0,
            "Sep": 1773.0,
            "Oct": 1542.0,
            "Nov": 870.0,
            "Dec": 589.0
        },
        "categories": [
            "HOM",
            "CLT",
            "AUT",
            "BKS",
            "ELE"
        ]
    },
    {
        "name": "David Medina",
        "region": "Central",
        "total_sales": 14461.0,
        "monthly_breakdown": {
            "Jan": 948.0,
            "Feb": 893.0,
            "Mar": 1959.0,
            "Apr": 500.0,
            "May": 748.0,
            "Jun": 1093.0,
            "Jul": 1949.0,
            "Aug": 509.0,
            "Sep": 1359.0,
            "Oct": 1528.0,
            "Nov": 1023.0,
            "Dec": 1952.0
        },
        "categories": [
            "SPR",
            "AUT",
            "HOM",
            "FUR"
        ]
    },
    {
        "name": "Debra Horn",
        "region": "East",
        "total_sales": 15731.0,
        "monthly_breakdown": {
            "Jan": 1138.0,
            "Feb": 1414.0,
            "Mar": 1578.0,
            "Apr": 729.0,
            "May": 1309.0,
            "Jun": 1739.0,
            "Jul": 1673.0,
            "Aug": 611.0,
            "Sep": 1957.0,
            "Oct": 1010.0,
            "Nov": 1377.0,
            "Dec": 1196.0
        },
        "categories": [
            "HOM"
        ]
    },
    {
        "name": "Cynthia Lee MD",
        "region": "East",
        "total_sales": 13141.0,
        "monthly_breakdown": {
            "Jan": 1476.0,
            "Feb": 794.0,
            "Mar": 913.0,
            "Apr": 1146.0,
            "May": 648.0,
            "Jun": 1237.0,
            "Jul": 1981.0,
            "Aug": 783.0,
            "Sep": 1279.0,
            "Oct": 812.0,
            "Nov": 1162.0,
            "Dec": 910.0
        },
        "categories": [
            "TOY",
            "FUR",
            "ELE"
        ]
    },
    {
        "name": "Leslie Chambers",
        "region": "Central",
        "total_sales": 15449.0,
        "monthly_breakdown": {
            "Jan": 597.0,
            "Feb": 1716.0,
            "Mar": 1300.0,
            "Apr": 1371.0,
            "May": 890.0,
            "Jun": 1554.0,
            "Jul": 1329.0,
            "Aug": 1124.0,
            "Sep": 1415.0,
            "Oct": 1439.0,
            "Nov": 1790.0,
            "Dec": 924.0
        },
        "categories": [
            "AUT",
            "HOM",
            "SPR",
            "ELE"
        ]
    },
    {
        "name": "Carolyn Bowman",
        "region": "South",
        "total_sales": 15724.0,
        "monthly_breakdown": {
            "Jan": 1829.0,
            "Feb": 1722.0,
            "Mar": 1139.0,
            "Apr": 936.0,
            "May": 1670.0,
            "Jun": 1535.0,
            "Jul": 1102.0,
            "Aug": 987.0,
            "Sep": 976.0,
            "Oct": 1628.0,
            "Nov": 1214.0,
            "Dec": 986.0
        },
        "categories": [
            "HOM",
            "BKS",
            "CLT",
            "ELE"
        ]
    },
    {
        "name": "Shannon Taylor",
        "region": "South",
        "total_sales": 14620.0,
        "monthly_breakdown": {
            "Jan": 871.0,
            "Feb": 1162.0,
            "Mar": 1522.0,
            "Apr": 1552.0,
            "May": 725.0,
            "Jun": 1453.0,
            "Jul": 620.0,
            "Aug": 656.0,
            "Sep": 1737.0,
            "Oct": 1319.0,
            "Nov": 1370.0,
            "Dec": 1633.0
        },
        "categories": [
            "SPR",
            "FUR",
            "HOM",
            "BKS"
        ]
    },
    {
        "name": "Jason Mcconnell",
        "region": "North",
        "total_sales": 15274.0,
        "monthly_breakdown": {
            "Jan": 544.0,
            "Feb": 1223.0,
            "Mar": 552.0,
            "Apr": 1136.0,
            "May": 1976.0,
            "Jun": 1389.0,
            "Jul": 1272.0,
            "Aug": 1604.0,
            "Sep": 1936.0,
            "Oct": 1107.0,
            "Nov": 1273.0,
            "Dec": 1262.0
        },
        "categories": [
            "HOM",
            "FUR",
            "AUT",
            "ELE"
        ]
    },
    {
        "name": "Paul Clark",
        "region": "North",
        "total_sales": 16574.0,
        "monthly_breakdown": {
            "Jan": 1144.0,
            "Feb": 1633.0,
            "Mar": 1130.0,
            "Apr": 967.0,
            "May": 624.0,
            "Jun": 1670.0,
            "Jul": 1464.0,
            "Aug": 1857.0,
            "Sep": 1400.0,
            "Oct": 1321.0,
            "Nov": 1876.0,
            "Dec": 1488.0
        },
        "categories": [
            "CLT",
            "BKS",
            "TOY"
        ]
    },
    {
        "name": "Johnathan Chapman",
        "region": "North",
        "total_sales": 17134.0,
        "monthly_breakdown": {
            "Jan": 1644.0,
            "Feb": 1002.0,
            "Mar": 729.0,
            "Apr": 1529.0,
            "May": 1375.0,
            "Jun": 853.0,
            "Jul": 1523.0,
            "Aug": 992.0,
            "Sep": 1966.0,
            "Oct": 1683.0,
            "Nov": 1860.0,
            "Dec": 1978.0
        },
        "categories": [
            "SPR",
            "HOM",
            "TOY",
            "FUR"
        ]
    },
    {
        "name": "James Perez",
        "region": "West",
        "total_sales": 15568.0,
        "monthly_breakdown": {
            "Jan": 1119.0,
            "Feb": 1708.0,
            "Mar": 643.0,
            "Apr": 1168.0,
            "May": 1983.0,
            "Jun": 1165.0,
            "Jul": 1894.0,
            "Aug": 623.0,
            "Sep": 1921.0,
            "Oct": 521.0,
            "Nov": 1169.0,
            "Dec": 1654.0
        },
        "categories": [
            "AUT",
            "BKS",
            "TOY"
        ]
    },
    {
        "name": "Robert Estrada",
        "region": "North",
        "total_sales": 14355.0,
        "monthly_breakdown": {
            "Jan": 568.0,
            "Feb": 1491.0,
            "Mar": 974.0,
            "Apr": 1982.0,
            "May": 1392.0,
            "Jun": 695.0,
            "Jul": 861.0,
            "Aug": 1674.0,
            "Sep": 714.0,
            "Oct": 1915.0,
            "Nov": 735.0,
            "Dec": 1354.0
        },
        "categories": [
            "AUT",
            "ELE"
        ]
    },
    {
        "name": "Robin Watkins",
        "region": "Central",
        "total_sales": 15890.0,
        "monthly_breakdown": {
            "Jan": 996.0,
            "Feb": 1403.0,
            "Mar": 1891.0,
            "Apr": 1733.0,
            "May": 1219.0,
            "Jun": 1851.0,
            "Jul": 1050.0,
            "Aug": 1419.0,
            "Sep": 999.0,
            "Oct": 564.0,
            "Nov": 1124.0,
            "Dec": 1641.0
        },
        "categories": [
            "BKS",
            "CLT"
        ]
    },
    {
        "name": "Krystal Burgess",
        "region": "Central",
        "total_sales": 13965.0,
        "monthly_breakdown": {
            "Jan": 936.0,
            "Feb": 1121.0,
            "Mar": 1086.0,
            "Apr": 820.0,
            "May": 758.0,
            "Jun": 1957.0,
            "Jul": 863.0,
            "Aug": 1901.0,
            "Sep": 951.0,
            "Oct": 1255.0,
            "Nov": 1393.0,
            "Dec": 924.0
        },
        "categories": [
            "CLT",
            "TOY",
            "ELE",
            "BKS",
            "HOM"
        ]
    },
    {
        "name": "Kevin Cantu",
        "region": "Central",
        "total_sales": 19605.0,
        "monthly_breakdown": {
            "Jan": 1756.0,
            "Feb": 1074.0,
            "Mar": 1550.0,
            "Apr": 1672.0,
            "May": 1703.0,
            "Jun": 1808.0,
            "Jul": 1580.0,
            "Aug": 1678.0,
            "Sep": 1341.0,
            "Oct": 1911.0,
            "Nov": 1595.0,
            "Dec": 1937.0
        },
        "categories": [
            "SPR",
            "HOM",
            "FUR"
        ]
    },
    {
        "name": "Michael Carter",
        "region": "West",
        "total_sales": 15165.0,
        "monthly_breakdown": {
            "Jan": 1302.0,
            "Feb": 1897.0,
            "Mar": 844.0,
            "Apr": 1249.0,
            "May": 1250.0,
            "Jun": 1424.0,
            "Jul": 721.0,
            "Aug": 1131.0,
            "Sep": 1037.0,
            "Oct": 1842.0,
            "Nov": 635.0,
            "Dec": 1833.0
        },
        "categories": [
            "HOM"
        ]
    },
    {
        "name": "Bryce Bridges",
        "region": "Central",
        "total_sales": 13274.0,
        "monthly_breakdown": {
            "Jan": 788.0,
            "Feb": 1365.0,
            "Mar": 520.0,
            "Apr": 777.0,
            "May": 1285.0,
            "Jun": 1292.0,
            "Jul": 1143.0,
            "Aug": 1510.0,
            "Sep": 816.0,
            "Oct": 867.0,
            "Nov": 1903.0,
            "Dec": 1008.0
        },
        "categories": [
            "AUT",
            "HOM",
            "ELE"
        ]
    },
    {
        "name": "Michelle Floyd",
        "region": "Central",
        "total_sales": 14678.0,
        "monthly_breakdown": {
            "Jan": 672.0,
            "Feb": 1108.0,
            "Mar": 929.0,
            "Apr": 602.0,
            "May": 904.0,
            "Jun": 1928.0,
            "Jul": 1112.0,
            "Aug": 1498.0,
            "Sep": 1206.0,
            "Oct": 1428.0,
            "Nov": 1740.0,
            "Dec": 1551.0
        },
        "categories": [
            "AUT",
            "ELE"
        ]
    },
    {
        "name": "Elizabeth Miles",
        "region": "South",
        "total_sales": 14560.0,
        "monthly_breakdown": {
            "Jan": 911.0,
            "Feb": 1332.0,
            "Mar": 1701.0,
            "Apr": 1018.0,
            "May": 1439.0,
            "Jun": 1202.0,
            "Jul": 1457.0,
            "Aug": 783.0,
            "Sep": 1048.0,
            "Oct": 993.0,
            "Nov": 1331.0,
            "Dec": 1345.0
        },
        "categories": [
            "HOM",
            "SPR",
            "BKS"
        ]
    },
    {
        "name": "Mrs. Elizabeth Hall DDS",
        "region": "West",
        "total_sales": 16397.0,
        "monthly_breakdown": {
            "Jan": 1031.0,
            "Feb": 1311.0,
            "Mar": 1461.0,
            "Apr": 1110.0,
            "May": 1103.0,
            "Jun": 1433.0,
            "Jul": 1560.0,
            "Aug": 1068.0,
            "Sep": 1435.0,
            "Oct": 1804.0,
            "Nov": 1644.0,
            "Dec": 1437.0
        },
        "categories": [
            "TOY"
        ]
    },
    {
        "name": "Rita Thomas",
        "region": "West",
        "total_sales": 13297.0,
        "monthly_breakdown": {
            "Jan": 1132.0,
            "Feb": 1680.0,
            "Mar": 1541.0,
            "Apr": 827.0,
            "May": 1456.0,
            "Jun": 959.0,
            "Jul": 821.0,
            "Aug": 983.0,
            "Sep": 1610.0,
            "Oct": 731.0,
            "Nov": 591.0,
            "Dec": 966.0
        },
        "categories": [
            "BKS"
        ]
    },
    {
        "name": "Monica Johnson",
        "region": "Central",
        "total_sales": 17239.0,
        "monthly_breakdown": {
            "Jan": 1086.0,
            "Feb": 1671.0,
            "Mar": 1690.0,
            "Apr": 1709.0,
            "May": 1783.0,
            "Jun": 1441.0,
            "Jul": 1701.0,
            "Aug": 1808.0,
            "Sep": 598.0,
            "Oct": 1632.0,
            "Nov": 566.0,
            "Dec": 1554.0
        },
        "categories": [
            "AUT",
            "HOM",
            "FUR"
        ]
    },
    {
        "name": "Steven Peters DDS",
        "region": "West",
        "total_sales": 14300.0,
        "monthly_breakdown": {
            "Jan": 1380.0,
            "Feb": 682.0,
            "Mar": 1854.0,
            "Apr": 1777.0,
            "May": 790.0,
            "Jun": 1686.0,
            "Jul": 602.0,
            "Aug": 832.0,
            "Sep": 1445.0,
            "Oct": 1304.0,
            "Nov": 1430.0,
            "Dec": 518.0
        },
        "categories": [
            "HOM",
            "CLT",
            "SPR",
            "TOY",
            "BKS"
        ]
    },
    {
        "name": "Anna Hoover",
        "region": "South",
        "total_sales": 11662.0,
        "monthly_breakdown": {
            "Jan": 648.0,
            "Feb": 876.0,
            "Mar": 1198.0,
            "Apr": 632.0,
            "May": 1951.0,
            "Jun": 587.0,
            "Jul": 1186.0,
            "Aug": 552.0,
            "Sep": 1018.0,
            "Oct": 637.0,
            "Nov": 1361.0,
            "Dec": 1016.0
        },
        "categories": [
            "AUT",
            "ELE"
        ]
    },
    {
        "name": "Jill Johnson",
        "region": "West",
        "total_sales": 14589.0,
        "monthly_breakdown": {
            "Jan": 1945.0,
            "Feb": 1089.0,
            "Mar": 1151.0,
            "Apr": 565.0,
            "May": 1085.0,
            "Jun": 1672.0,
            "Jul": 1239.0,
            "Aug": 1942.0,
            "Sep": 880.0,
            "Oct": 590.0,
            "Nov": 1721.0,
            "Dec": 710.0
        },
        "categories": [
            "TOY",
            "ELE",
            "BKS",
            "SPR"
        ]
    },
    {
        "name": "Victor Martin",
        "region": "Central",
        "total_sales": 15951.0,
        "monthly_breakdown": {
            "Jan": 1984.0,
            "Feb": 851.0,
            "Mar": 839.0,
            "Apr": 1715.0,
            "May": 1662.0,
            "Jun": 884.0,
            "Jul": 1976.0,
            "Aug": 1206.0,
            "Sep": 1536.0,
            "Oct": 636.0,
            "Nov": 1005.0,
            "Dec": 1657.0
        },
        "categories": [
            "HOM",
            "TOY",
            "FUR"
        ]
    },
    {
        "name": "Bryan Foster",
        "region": "East",
        "total_sales": 19578.0,
        "monthly_breakdown": {
            "Jan": 1356.0,
            "Feb": 942.0,
            "Mar": 1356.0,
            "Apr": 1963.0,
            "May": 1337.0,
            "Jun": 1771.0,
            "Jul": 1812.0,
            "Aug": 1672.0,
            "Sep": 1974.0,
            "Oct": 1934.0,
            "Nov": 1725.0,
            "Dec": 1736.0
        },
        "categories": [
            "SPR"
        ]
    },
    {
        "name": "Kathleen Ford",
        "region": "East",
        "total_sales": 13398.0,
        "monthly_breakdown": {
            "Jan": 1855.0,
            "Feb": 1049.0,
            "Mar": 695.0,
            "Apr": 733.0,
            "May": 820.0,
            "Jun": 1717.0,
            "Jul": 948.0,
            "Aug": 1822.0,
            "Sep": 757.0,
            "Oct": 1794.0,
            "Nov": 508.0,
            "Dec": 700.0
        },
        "categories": [
            "HOM",
            "FUR",
            "ELE",
            "TOY"
        ]
    },
    {
        "name": "Edward Wilkerson",
        "region": "East",
        "total_sales": 16624.0,
        "monthly_breakdown": {
            "Jan": 1198.0,
            "Feb": 1273.0,
            "Mar": 1317.0,
            "Apr": 1966.0,
            "May": 1895.0,
            "Jun": 908.0,
            "Jul": 1661.0,
            "Aug": 1130.0,
            "Sep": 1850.0,
            "Oct": 1489.0,
            "Nov": 668.0,
            "Dec": 1269.0
        },
        "categories": [
            "TOY",
            "HOM",
            "ELE"
        ]
    },
    {
        "name": "Ryan Davis",
        "region": "East",
        "total_sales": 12305.0,
        "monthly_breakdown": {
            "Jan": 1530.0,
            "Feb": 1963.0,
            "Mar": 1081.0,
            "Apr": 509.0,
            "May": 558.0,
            "Jun": 615.0,
            "Jul": 653.0,
            "Aug": 578.0,
            "Sep": 1818.0,
            "Oct": 589.0,
            "Nov": 658.0,
            "Dec": 1753.0
        },
        "categories": [
            "HOM"
        ]
    },
    {
        "name": "Luis Pham",
        "region": "North",
        "total_sales": 15511.0,
        "monthly_breakdown": {
            "Jan": 1869.0,
            "Feb": 1783.0,
            "Mar": 910.0,
            "Apr": 1250.0,
            "May": 634.0,
            "Jun": 889.0,
            "Jul": 956.0,
            "Aug": 1655.0,
            "Sep": 1711.0,
            "Oct": 878.0,
            "Nov": 1928.0,
            "Dec": 1048.0
        },
        "categories": [
            "SPR",
            "FUR",
            "HOM",
            "CLT"
        ]
    },
    {
        "name": "Steve Blake",
        "region": "South",
        "total_sales": 16427.0,
        "monthly_breakdown": {
            "Jan": 1428.0,
            "Feb": 1426.0,
            "Mar": 1941.0,
            "Apr": 1048.0,
            "May": 1861.0,
            "Jun": 1764.0,
            "Jul": 1047.0,
            "Aug": 1502.0,
            "Sep": 817.0,
            "Oct": 1235.0,
            "Nov": 776.0,
            "Dec": 1582.0
        },
        "categories": [
            "AUT",
            "CLT",
            "SPR",
            "HOM"
        ]
    },
    {
        "name": "Alexander Wang",
        "region": "South",
        "total_sales": 13138.0,
        "monthly_breakdown": {
            "Jan": 1316.0,
            "Feb": 1315.0,
            "Mar": 806.0,
            "Apr": 1459.0,
            "May": 1310.0,
            "Jun": 609.0,
            "Jul": 1075.0,
            "Aug": 675.0,
            "Sep": 658.0,
            "Oct": 1154.0,
            "Nov": 1923.0,
            "Dec": 838.0
        },
        "categories": [
            "ELE"
        ]
    },
    {
        "name": "Anthony Brooks",
        "region": "Central",
        "total_sales": 11547.0,
        "monthly_breakdown": {
            "Jan": 1306.0,
            "Feb": 1008.0,
            "Mar": 551.0,
            "Apr": 875.0,
            "May": 777.0,
            "Jun": 539.0,
            "Jul": 902.0,
            "Aug": 1249.0,
            "Sep": 1096.0,
            "Oct": 712.0,
            "Nov": 1069.0,
            "Dec": 1463.0
        },
        "categories": [
            "CLT",
            "TOY",
            "ELE"
        ]
    },
    {
        "name": "Anna Fleming",
        "region": "Central",
        "total_sales": 13547.0,
        "monthly_breakdown": {
            "Jan": 1306.0,
            "Feb": 1625.0,
            "Mar": 608.0,
            "Apr": 1118.0,
            "May": 1220.0,
            "Jun": 1702.0,
            "Jul": 1109.0,
            "Aug": 1331.0,
            "Sep": 506.0,
            "Oct": 563.0,
            "Nov": 1802.0,
            "Dec": 657.0
        },
        "categories": [
            "SPR",
            "AUT"
        ]
    },
    {
        "name": "Matthew Salazar Jr.",
        "region": "Central",
        "total_sales": 12796.0,
        "monthly_breakdown": {
            "Jan": 789.0,
            "Feb": 816.0,
            "Mar": 1920.0,
            "Apr": 880.0,
            "May": 546.0,
            "Jun": 967.0,
            "Jul": 632.0,
            "Aug": 1171.0,
            "Sep": 1367.0,
            "Oct": 890.0,
            "Nov": 1179.0,
            "Dec": 1639.0
        },
        "categories": [
            "SPR",
            "HOM"
        ]
    },
    {
        "name": "Matthew Briggs",
        "region": "East",
        "total_sales": 15732.0,
        "monthly_breakdown": {
            "Jan": 657.0,
            "Feb": 1777.0,
            "Mar": 1316.0,
            "Apr": 1783.0,
            "May": 1981.0,
            "Jun": 1328.0,
            "Jul": 747.0,
            "Aug": 1708.0,
            "Sep": 1128.0,
            "Oct": 726.0,
            "Nov": 701.0,
            "Dec": 1880.0
        },
        "categories": [
            "BKS",
            "CLT",
            "ELE",
            "SPR",
            "FUR"
        ]
    },
    {
        "name": "Robert Lopez",
        "region": "West",
        "total_sales": 15303.0,
        "monthly_breakdown": {
            "Jan": 832.0,
            "Feb": 1777.0,
            "Mar": 1670.0,
            "Apr": 939.0,
            "May": 1063.0,
            "Jun": 1432.0,
            "Jul": 1693.0,
            "Aug": 905.0,
            "Sep": 841.0,
            "Oct": 1422.0,
            "Nov": 1564.0,
            "Dec": 1165.0
        },
        "categories": [
            "BKS",
            "HOM",
            "SPR"
        ]
    },
    {
        "name": "Timothy Bowen",
        "region": "West",
        "total_sales": 13901.0,
        "monthly_breakdown": {
            "Jan": 743.0,
            "Feb": 1219.0,
            "Mar": 1990.0,
            "Apr": 1224.0,
            "May": 1665.0,
            "Jun": 1373.0,
            "Jul": 733.0,
            "Aug": 1621.0,
            "Sep": 644.0,
            "Oct": 1148.0,
            "Nov": 619.0,
            "Dec": 922.0
        },
        "categories": [
            "BKS",
            "SPR",
            "AUT",
            "HOM"
        ]
    },
    {
        "name": "Zachary Russell",
        "region": "East",
        "total_sales": 16090.0,
        "monthly_breakdown": {
            "Jan": 1109.0,
            "Feb": 1653.0,
            "Mar": 1426.0,
            "Apr": 962.0,
            "May": 1430.0,
            "Jun": 683.0,
            "Jul": 1750.0,
            "Aug": 869.0,
            "Sep": 1104.0,
            "Oct": 1718.0,
            "Nov": 1752.0,
            "Dec": 1634.0
        },
        "categories": [
            "HOM",
            "SPR",
            "FUR",
            "BKS"
        ]
    },
    {
        "name": "William Martin",
        "region": "South",
        "total_sales": 13689.0,
        "monthly_breakdown": {
            "Jan": 1648.0,
            "Feb": 1160.0,
            "Mar": 665.0,
            "Apr": 705.0,
            "May": 505.0,
            "Jun": 1422.0,
            "Jul": 1224.0,
            "Aug": 739.0,
            "Sep": 1019.0,
            "Oct": 1827.0,
            "Nov": 1755.0,
            "Dec": 1020.0
        },
        "categories": [
            "SPR",
            "AUT",
            "BKS",
            "ELE"
        ]
    },
    {
        "name": "Jennifer Gutierrez",
        "region": "West",
        "total_sales": 14491.0,
        "monthly_breakdown": {
            "Jan": 1667.0,
            "Feb": 1406.0,
            "Mar": 1032.0,
            "Apr": 723.0,
            "May": 1875.0,
            "Jun": 1955.0,
            "Jul": 635.0,
            "Aug": 1116.0,
            "Sep": 553.0,
            "Oct": 749.0,
            "Nov": 1352.0,
            "Dec": 1428.0
        },
        "categories": [
            "CLT",
            "BKS",
            "HOM",
            "AUT",
            "FUR"
        ]
    },
    {
        "name": "James Peterson",
        "region": "West",
        "total_sales": 12712.0,
        "monthly_breakdown": {
            "Jan": 1248.0,
            "Feb": 1690.0,
            "Mar": 605.0,
            "Apr": 731.0,
            "May": 520.0,
            "Jun": 1181.0,
            "Jul": 743.0,
            "Aug": 985.0,
            "Sep": 669.0,
            "Oct": 1777.0,
            "Nov": 1548.0,
            "Dec": 1015.0
        },
        "categories": [
            "CLT"
        ]
    },
    {
        "name": "Kristin Smith",
        "region": "North",
        "total_sales": 15515.0,
        "monthly_breakdown": {
            "Jan": 1774.0,
            "Feb": 1062.0,
            "Mar": 1293.0,
            "Apr": 626.0,
            "May": 1398.0,
            "Jun": 1551.0,
            "Jul": 1792.0,
            "Aug": 1846.0,
            "Sep": 1740.0,
            "Oct": 1126.0,
            "Nov": 545.0,
            "Dec": 762.0
        },
        "categories": [
            "AUT",
            "CLT",
            "ELE",
            "TOY",
            "FUR"
        ]
    },
    {
        "name": "Kimberly Ponce",
        "region": "Central",
        "total_sales": 15454.0,
        "monthly_breakdown": {
            "Jan": 1061.0,
            "Feb": 1003.0,
            "Mar": 1804.0,
            "Apr": 1718.0,
            "May": 900.0,
            "Jun": 1596.0,
            "Jul": 1347.0,
            "Aug": 600.0,
            "Sep": 1163.0,
            "Oct": 1755.0,
            "Nov": 1559.0,
            "Dec": 948.0
        },
        "categories": [
            "TOY",
            "CLT",
            "HOM"
        ]
    },
    {
        "name": "Wayne Petersen",
        "region": "West",
        "total_sales": 13900.0,
        "monthly_breakdown": {
            "Jan": 682.0,
            "Feb": 626.0,
            "Mar": 1487.0,
            "Apr": 1179.0,
            "May": 1266.0,
            "Jun": 1919.0,
            "Jul": 1798.0,
            "Aug": 1045.0,
            "Sep": 835.0,
            "Oct": 1596.0,
            "Nov": 600.0,
            "Dec": 867.0
        },
        "categories": [
            "FUR"
        ]
    },
    {
        "name": "Kathy Ewing",
        "region": "East",
        "total_sales": 12687.0,
        "monthly_breakdown": {
            "Jan": 1675.0,
            "Feb": 841.0,
            "Mar": 578.0,
            "Apr": 1159.0,
            "May": 1799.0,
            "Jun": 1166.0,
            "Jul": 1062.0,
            "Aug": 648.0,
            "Sep": 511.0,
            "Oct": 1371.0,
            "Nov": 1157.0,
            "Dec": 720.0
        },
        "categories": [
            "TOY",
            "CLT",
            "SPR",
            "FUR",
            "ELE"
        ]
    },
    {
        "name": "Christopher Monroe",
        "region": "Central",
        "total_sales": 14519.0,
        "monthly_breakdown": {
            "Jan": 997.0,
            "Feb": 1072.0,
            "Mar": 582.0,
            "Apr": 1411.0,
            "May": 1298.0,
            "Jun": 1572.0,
            "Jul": 996.0,
            "Aug": 1294.0,
            "Sep": 1861.0,
            "Oct": 637.0,
            "Nov": 1267.0,
            "Dec": 1532.0
        },
        "categories": [
            "AUT",
            "TOY",
            "SPR",
            "ELE",
            "BKS"
        ]
    },
    {
        "name": "David Guzman",
        "region": "South",
        "total_sales": 12694.0,
        "monthly_breakdown": {
            "Jan": 1361.0,
            "Feb": 1221.0,
            "Mar": 701.0,
            "Apr": 562.0,
            "May": 987.0,
            "Jun": 814.0,
            "Jul": 1468.0,
            "Aug": 1424.0,
            "Sep": 830.0,
            "Oct": 1613.0,
            "Nov": 1022.0,
            "Dec": 691.0
        },
        "categories": [
            "BKS",
            "SPR"
        ]
    },
    {
        "name": "Jordan Mathis",
        "region": "East",
        "total_sales": 13982.0,
        "monthly_breakdown": {
            "Jan": 534.0,
            "Feb": 1635.0,
            "Mar": 509.0,
            "Apr": 887.0,
            "May": 752.0,
            "Jun": 1070.0,
            "Jul": 1435.0,
            "Aug": 1935.0,
            "Sep": 855.0,
            "Oct": 1715.0,
            "Nov": 1283.0,
            "Dec": 1372.0
        },
        "categories": [
            "ELE",
            "CLT",
            "SPR"
        ]
    },
    {
        "name": "Christine Sanders",
        "region": "South",
        "total_sales": 17133.0,
        "monthly_breakdown": {
            "Jan": 1840.0,
            "Feb": 1648.0,
            "Mar": 1901.0,
            "Apr": 1389.0,
            "May": 1302.0,
            "Jun": 681.0,
            "Jul": 627.0,
            "Aug": 1810.0,
            "Sep": 1152.0,
            "Oct": 1858.0,
            "Nov": 1277.0,
            "Dec": 1648.0
        },
        "categories": [
            "BKS"
        ]
    },
    {
        "name": "Bradley Paul",
        "region": "East",
        "total_sales": 13281.0,
        "monthly_breakdown": {
            "Jan": 1725.0,
            "Feb": 1250.0,
            "Mar": 1365.0,
            "Apr": 1197.0,
            "May": 897.0,
            "Jun": 782.0,
            "Jul": 538.0,
            "Aug": 659.0,
            "Sep": 1037.0,
            "Oct": 1068.0,
            "Nov": 1691.0,
            "Dec": 1072.0
        },
        "categories": [
            "TOY",
            "AUT"
        ]
    },
    {
        "name": "Andres Coleman",
        "region": "North",
        "total_sales": 15818.0,
        "monthly_breakdown": {
            "Jan": 760.0,
            "Feb": 1696.0,
            "Mar": 1773.0,
            "Apr": 1773.0,
            "May": 618.0,
            "Jun": 1333.0,
            "Jul": 1672.0,
            "Aug": 1336.0,
            "Sep": 1391.0,
            "Oct": 1070.0,
            "Nov": 954.0,
            "Dec": 1442.0
        },
        "categories": [
            "AUT",
            "BKS"
        ]
    },
    {
        "name": "Nicole Chen",
        "region": "Central",
        "total_sales": 13983.0,
        "monthly_breakdown": {
            "Jan": 786.0,
            "Feb": 1655.0,
            "Mar": 578.0,
            "Apr": 655.0,
            "May": 1934.0,
            "Jun": 1135.0,
            "Jul": 1963.0,
            "Aug": 848.0,
            "Sep": 1025.0,
            "Oct": 1810.0,
            "Nov": 782.0,
            "Dec": 812.0
        },
        "categories": [
            "CLT",
            "AUT",
            "BKS",
            "FUR",
            "HOM"
        ]
    },
    {
        "name": "Sean Hunter",
        "region": "West",
        "total_sales": 17409.0,
        "monthly_breakdown": {
            "Jan": 632.0,
            "Feb": 1449.0,
            "Mar": 1987.0,
            "Apr": 1438.0,
            "May": 1662.0,
            "Jun": 1669.0,
            "Jul": 1597.0,
            "Aug": 524.0,
            "Sep": 1783.0,
            "Oct": 1762.0,
            "Nov": 1156.0,
            "Dec": 1750.0
        },
        "categories": [
            "ELE",
            "AUT",
            "FUR",
            "HOM",
            "SPR"
        ]
    },
    {
        "name": "Alexander Ford",
        "region": "South",
        "total_sales": 17572.0,
        "monthly_breakdown": {
            "Jan": 1437.0,
            "Feb": 1256.0,
            "Mar": 1975.0,
            "Apr": 1818.0,
            "May": 671.0,
            "Jun": 1929.0,
            "Jul": 1423.0,
            "Aug": 1624.0,
            "Sep": 894.0,
            "Oct": 1099.0,
            "Nov": 1857.0,
            "Dec": 1589.0
        },
        "categories": [
            "CLT"
        ]
    },
    {
        "name": "Darlene Moore",
        "region": "North",
        "total_sales": 17344.0,
        "monthly_breakdown": {
            "Jan": 1777.0,
            "Feb": 1086.0,
            "Mar": 881.0,
            "Apr": 1899.0,
            "May": 1630.0,
            "Jun": 1900.0,
            "Jul": 1686.0,
            "Aug": 549.0,
            "Sep": 1549.0,
            "Oct": 1862.0,
            "Nov": 1522.0,
            "Dec": 1003.0
        },
        "categories": [
            "AUT"
        ]
    },
    {
        "name": "Kristin Santos",
        "region": "East",
        "total_sales": 16928.0,
        "monthly_breakdown": {
            "Jan": 1498.0,
            "Feb": 1936.0,
            "Mar": 1230.0,
            "Apr": 1841.0,
            "May": 1854.0,
            "Jun": 1317.0,
            "Jul": 1600.0,
            "Aug": 1312.0,
            "Sep": 1063.0,
            "Oct": 1789.0,
            "Nov": 876.0,
            "Dec": 612.0
        },
        "categories": [
            "HOM",
            "AUT"
        ]
    },
    {
        "name": "Michael Ferguson",
        "region": "East",
        "total_sales": 15540.0,
        "monthly_breakdown": {
            "Jan": 688.0,
            "Feb": 1444.0,
            "Mar": 1999.0,
            "Apr": 1644.0,
            "May": 1513.0,
            "Jun": 934.0,
            "Jul": 1105.0,
            "Aug": 1344.0,
            "Sep": 967.0,
            "Oct": 722.0,
            "Nov": 1736.0,
            "Dec": 1444.0
        },
        "categories": [
            "HOM",
            "ELE"
        ]
    },
    {
        "name": "Angelica Smith",
        "region": "South",
        "total_sales": 14506.0,
        "monthly_breakdown": {
            "Jan": 859.0,
            "Feb": 570.0,
            "Mar": 1559.0,
            "Apr": 1397.0,
            "May": 920.0,
            "Jun": 1259.0,
            "Jul": 1621.0,
            "Aug": 1266.0,
            "Sep": 867.0,
            "Oct": 896.0,
            "Nov": 1750.0,
            "Dec": 1542.0
        },
        "categories": [
            "TOY",
            "HOM",
            "CLT"
        ]
    },
    {
        "name": "Eric Chapman",
        "region": "East",
        "total_sales": 14245.0,
        "monthly_breakdown": {
            "Jan": 1434.0,
            "Feb": 885.0,
            "Mar": 585.0,
            "Apr": 982.0,
            "May": 954.0,
            "Jun": 1120.0,
            "Jul": 1433.0,
            "Aug": 934.0,
            "Sep": 697.0,
            "Oct": 1868.0,
            "Nov": 1514.0,
            "Dec": 1839.0
        },
        "categories": [
            "SPR",
            "CLT"
        ]
    },
    {
        "name": "Linda Mcclain",
        "region": "West",
        "total_sales": 13899.0,
        "monthly_breakdown": {
            "Jan": 545.0,
            "Feb": 648.0,
            "Mar": 867.0,
            "Apr": 1005.0,
            "May": 1160.0,
            "Jun": 1505.0,
            "Jul": 858.0,
            "Aug": 1672.0,
            "Sep": 970.0,
            "Oct": 1646.0,
            "Nov": 1897.0,
            "Dec": 1126.0
        },
        "categories": [
            "ELE",
            "FUR",
            "HOM"
        ]
    },
    {
        "name": "Dr. Sherry Johnson DVM",
        "region": "Central",
        "total_sales": 14809.0,
        "monthly_breakdown": {
            "Jan": 1498.0,
            "Feb": 1664.0,
            "Mar": 728.0,
            "Apr": 701.0,
            "May": 1138.0,
            "Jun": 1278.0,
            "Jul": 1318.0,
            "Aug": 1520.0,
            "Sep": 946.0,
            "Oct": 1943.0,
            "Nov": 1542.0,
            "Dec": 533.0
        },
        "categories": [
            "FUR",
            "SPR",
            "HOM"
        ]
    },
    {
        "name": "Patricia Mcmahon",
        "region": "South",
        "total_sales": 14331.0,
        "monthly_breakdown": {
            "Jan": 834.0,
            "Feb": 1907.0,
            "Mar": 569.0,
            "Apr": 769.0,
            "May": 1451.0,
            "Jun": 590.0,
            "Jul": 1458.0,
            "Aug": 1485.0,
            "Sep": 1753.0,
            "Oct": 1624.0,
            "Nov": 1271.0,
            "Dec": 620.0
        },
        "categories": [
            "SPR",
            "TOY",
            "AUT"
        ]
    },
    {
        "name": "Jacob Raymond",
        "region": "Central",
        "total_sales": 12942.0,
        "monthly_breakdown": {
            "Jan": 1295.0,
            "Feb": 849.0,
            "Mar": 1686.0,
            "Apr": 527.0,
            "May": 958.0,
            "Jun": 1426.0,
            "Jul": 881.0,
            "Aug": 842.0,
            "Sep": 920.0,
            "Oct": 502.0,
            "Nov": 1505.0,
            "Dec": 1551.0
        },
        "categories": [
            "BKS",
            "HOM",
            "ELE",
            "TOY",
            "SPR"
        ]
    },
    {
        "name": "Catherine Acosta",
        "region": "South",
        "total_sales": 15537.0,
        "monthly_breakdown": {
            "Jan": 1737.0,
            "Feb": 1200.0,
            "Mar": 1881.0,
            "Apr": 1282.0,
            "May": 1236.0,
            "Jun": 1818.0,
            "Jul": 1917.0,
            "Aug": 745.0,
            "Sep": 1538.0,
            "Oct": 881.0,
            "Nov": 723.0,
            "Dec": 579.0
        },
        "categories": [
            "TOY",
            "HOM"
        ]
    },
    {
        "name": "Courtney Holmes",
        "region": "Central",
        "total_sales": 13594.0,
        "monthly_breakdown": {
            "Jan": 1512.0,
            "Feb": 500.0,
            "Mar": 650.0,
            "Apr": 749.0,
            "May": 1847.0,
            "Jun": 1169.0,
            "Jul": 1120.0,
            "Aug": 1774.0,
            "Sep": 1026.0,
            "Oct": 906.0,
            "Nov": 803.0,
            "Dec": 1538.0
        },
        "categories": [
            "FUR",
            "SPR"
        ]
    },
    {
        "name": "Melissa Riley",
        "region": "East",
        "total_sales": 18175.0,
        "monthly_breakdown": {
            "Jan": 887.0,
            "Feb": 1949.0,
            "Mar": 1743.0,
            "Apr": 1724.0,
            "May": 1881.0,
            "Jun": 1520.0,
            "Jul": 550.0,
            "Aug": 562.0,
            "Sep": 1892.0,
            "Oct": 1835.0,
            "Nov": 1668.0,
            "Dec": 1964.0
        },
        "categories": [
            "BKS"
        ]
    },
    {
        "name": "Michael Flowers",
        "region": "North",
        "total_sales": 16284.0,
        "monthly_breakdown": {
            "Jan": 1604.0,
            "Feb": 1102.0,
            "Mar": 1533.0,
            "Apr": 885.0,
            "May": 1380.0,
            "Jun": 1722.0,
            "Jul": 1478.0,
            "Aug": 1514.0,
            "Sep": 933.0,
            "Oct": 1455.0,
            "Nov": 1341.0,
            "Dec": 1337.0
        },
        "categories": [
            "SPR"
        ]
    },
    {
        "name": "Bruce Salinas",
        "region": "North",
        "total_sales": 13365.0,
        "monthly_breakdown": {
            "Jan": 1933.0,
            "Feb": 818.0,
            "Mar": 954.0,
            "Apr": 837.0,
            "May": 1327.0,
            "Jun": 1360.0,
            "Jul": 938.0,
            "Aug": 1545.0,
            "Sep": 1405.0,
            "Oct": 778.0,
            "Nov": 773.0,
            "Dec": 697.0
        },
        "categories": [
            "AUT",
            "HOM",
            "FUR",
            "TOY",
            "BKS"
        ]
    },
    {
        "name": "Kaylee Spencer",
        "region": "South",
        "total_sales": 16624.0,
        "monthly_breakdown": {
            "Jan": 1286.0,
            "Feb": 1779.0,
            "Mar": 568.0,
            "Apr": 1281.0,
            "May": 838.0,
            "Jun": 1831.0,
            "Jul": 1148.0,
            "Aug": 1958.0,
            "Sep": 1824.0,
            "Oct": 1585.0,
            "Nov": 1777.0,
            "Dec": 749.0
        },
        "categories": [
            "BKS",
            "AUT",
            "HOM",
            "ELE"
        ]
    },
    {
        "name": "Helen Gonzales",
        "region": "East",
        "total_sales": 17913.0,
        "monthly_breakdown": {
            "Jan": 1367.0,
            "Feb": 1180.0,
            "Mar": 1961.0,
            "Apr": 1749.0,
            "May": 532.0,
            "Jun": 1692.0,
            "Jul": 1969.0,
            "Aug": 1577.0,
            "Sep": 573.0,
            "Oct": 1667.0,
            "Nov": 1908.0,
            "Dec": 1738.0
        },
        "categories": [
            "HOM"
        ]
    },
    {
        "name": "Catherine Bell",
        "region": "West",
        "total_sales": 13586.0,
        "monthly_breakdown": {
            "Jan": 904.0,
            "Feb": 522.0,
            "Mar": 1556.0,
            "Apr": 1081.0,
            "May": 559.0,
            "Jun": 1399.0,
            "Jul": 1147.0,
            "Aug": 1865.0,
            "Sep": 897.0,
            "Oct": 1642.0,
            "Nov": 890.0,
            "Dec": 1124.0
        },
        "categories": [
            "CLT",
            "TOY",
            "FUR",
            "HOM"
        ]
    },
    {
        "name": "Teresa Ward",
        "region": "West",
        "total_sales": 13395.0,
        "monthly_breakdown": {
            "Jan": 551.0,
            "Feb": 1454.0,
            "Mar": 967.0,
            "Apr": 1910.0,
            "May": 1592.0,
            "Jun": 630.0,
            "Jul": 580.0,
            "Aug": 1848.0,
            "Sep": 924.0,
            "Oct": 1619.0,
            "Nov": 518.0,
            "Dec": 802.0
        },
        "categories": [
            "TOY"
        ]
    },
    {
        "name": "Matthew Lewis",
        "region": "East",
        "total_sales": 12092.0,
        "monthly_breakdown": {
            "Jan": 1158.0,
            "Feb": 564.0,
            "Mar": 538.0,
            "Apr": 1319.0,
            "May": 858.0,
            "Jun": 1117.0,
            "Jul": 799.0,
            "Aug": 1167.0,
            "Sep": 956.0,
            "Oct": 1161.0,
            "Nov": 1561.0,
            "Dec": 894.0
        },
        "categories": [
            "BKS",
            "TOY"
        ]
    },
    {
        "name": "David Smith",
        "region": "East",
        "total_sales": 16969.0,
        "monthly_breakdown": {
            "Jan": 745.0,
            "Feb": 1688.0,
            "Mar": 652.0,
            "Apr": 501.0,
            "May": 1998.0,
            "Jun": 1704.0,
            "Jul": 672.0,
            "Aug": 1942.0,
            "Sep": 1981.0,
            "Oct": 1700.0,
            "Nov": 1538.0,
            "Dec": 1848.0
        },
        "categories": [
            "BKS",
            "ELE"
        ]
    },
    {
        "name": "Julie Jackson",
        "region": "West",
        "total_sales": 15357.0,
        "monthly_breakdown": {
            "Jan": 650.0,
            "Feb": 1328.0,
            "Mar": 754.0,
            "Apr": 586.0,
            "May": 1564.0,
            "Jun": 1900.0,
            "Jul": 1898.0,
            "Aug": 911.0,
            "Sep": 1868.0,
            "Oct": 1260.0,
            "Nov": 1832.0,
            "Dec": 806.0
        },
        "categories": [
            "BKS",
            "FUR",
            "CLT",
            "SPR",
            "TOY"
        ]
    },
    {
        "name": "Joshua Johnson",
        "region": "South",
        "total_sales": 15900.0,
        "monthly_breakdown": {
            "Jan": 1331.0,
            "Feb": 1543.0,
            "Mar": 1906.0,
            "Apr": 1977.0,
            "May": 998.0,
            "Jun": 1271.0,
            "Jul": 877.0,
            "Aug": 501.0,
            "Sep": 1341.0,
            "Oct": 1361.0,
            "Nov": 1674.0,
            "Dec": 1120.0
        },
        "categories": [
            "HOM",
            "FUR",
            "SPR",
            "AUT",
            "CLT"
        ]
    },
    {
        "name": "Michele Hunt",
        "region": "West",
        "total_sales": 13732.0,
        "monthly_breakdown": {
            "Jan": 1187.0,
            "Feb": 1821.0,
            "Mar": 635.0,
            "Apr": 1357.0,
            "May": 769.0,
            "Jun": 1685.0,
            "Jul": 781.0,
            "Aug": 513.0,
            "Sep": 890.0,
            "Oct": 1936.0,
            "Nov": 1206.0,
            "Dec": 952.0
        },
        "categories": [
            "ELE",
            "CLT",
            "TOY"
        ]
    },
    {
        "name": "Linda Carpenter",
        "region": "West",
        "total_sales": 13871.0,
        "monthly_breakdown": {
            "Jan": 1143.0,
            "Feb": 1170.0,
            "Mar": 1205.0,
            "Apr": 1338.0,
            "May": 1014.0,
            "Jun": 695.0,
            "Jul": 1990.0,
            "Aug": 1099.0,
            "Sep": 611.0,
            "Oct": 1887.0,
            "Nov": 799.0,
            "Dec": 920.0
        },
        "categories": [
            "CLT"
        ]
    },
    {
        "name": "Mary Lopez",
        "region": "South",
        "total_sales": 15548.0,
        "monthly_breakdown": {
            "Jan": 1623.0,
            "Feb": 1249.0,
            "Mar": 1271.0,
            "Apr": 1866.0,
            "May": 695.0,
            "Jun": 1273.0,
            "Jul": 1750.0,
            "Aug": 1366.0,
            "Sep": 828.0,
            "Oct": 1613.0,
            "Nov": 1109.0,
            "Dec": 905.0
        },
        "categories": [
            "HOM",
            "CLT"
        ]
    },
    {
        "name": "Michael Valdez",
        "region": "West",
        "total_sales": 14590.0,
        "monthly_breakdown": {
            "Jan": 621.0,
            "Feb": 1016.0,
            "Mar": 1724.0,
            "Apr": 1588.0,
            "May": 1884.0,
            "Jun": 865.0,
            "Jul": 964.0,
            "Aug": 1275.0,
            "Sep": 737.0,
            "Oct": 1032.0,
            "Nov": 1534.0,
            "Dec": 1350.0
        },
        "categories": [
            "HOM",
            "BKS",
            "FUR",
            "ELE"
        ]
    },
    {
        "name": "Wesley Sanchez",
        "region": "East",
        "total_sales": 13362.0,
        "monthly_breakdown": {
            "Jan": 1136.0,
            "Feb": 720.0,
            "Mar": 692.0,
            "Apr": 1796.0,
            "May": 694.0,
            "Jun": 1977.0,
            "Jul": 1639.0,
            "Aug": 519.0,
            "Sep": 659.0,
            "Oct": 1900.0,
            "Nov": 559.0,
            "Dec": 1071.0
        },
        "categories": [
            "ELE",
            "BKS"
        ]
    },
    {
        "name": "Nicole Wright",
        "region": "Central",
        "total_sales": 13382.0,
        "monthly_breakdown": {
            "Jan": 975.0,
            "Feb": 1231.0,
            "Mar": 1202.0,
            "Apr": 919.0,
            "May": 1473.0,
            "Jun": 1356.0,
            "Jul": 837.0,
            "Aug": 1299.0,
            "Sep": 700.0,
            "Oct": 690.0,
            "Nov": 1305.0,
            "Dec": 1395.0
        },
        "categories": [
            "SPR",
            "ELE",
            "HOM",
            "AUT"
        ]
    },
    {
        "name": "Brandi Long",
        "region": "Central",
        "total_sales": 14244.0,
        "monthly_breakdown": {
            "Jan": 804.0,
            "Feb": 1299.0,
            "Mar": 1046.0,
            "Apr": 1936.0,
            "May": 1296.0,
            "Jun": 821.0,
            "Jul": 1015.0,
            "Aug": 1789.0,
            "Sep": 774.0,
            "Oct": 685.0,
            "Nov": 1567.0,
            "Dec": 1212.0
        },
        "categories": [
            "FUR",
            "HOM",
            "BKS",
            "ELE",
            "SPR"
        ]
    },
    {
        "name": "Nichole Goodman",
        "region": "Central",
        "total_sales": 15889.0,
        "monthly_breakdown": {
            "Jan": 780.0,
            "Feb": 1478.0,
            "Mar": 1748.0,
            "Apr": 826.0,
            "May": 587.0,
            "Jun": 866.0,
            "Jul": 1520.0,
            "Aug": 1847.0,
            "Sep": 1965.0,
            "Oct": 1163.0,
            "Nov": 1421.0,
            "Dec": 1688.0
        },
        "categories": [
            "ELE",
            "CLT",
            "SPR",
            "AUT"
        ]
    },
    {
        "name": "Cameron Walker",
        "region": "North",
        "total_sales": 17148.0,
        "monthly_breakdown": {
            "Jan": 1906.0,
            "Feb": 1232.0,
            "Mar": 1073.0,
            "Apr": 1325.0,
            "May": 1804.0,
            "Jun": 1848.0,
            "Jul": 642.0,
            "Aug": 1330.0,
            "Sep": 1753.0,
            "Oct": 1298.0,
            "Nov": 1002.0,
            "Dec": 1935.0
        },
        "categories": [
            "CLT",
            "FUR",
            "TOY",
            "ELE",
            "HOM"
        ]
    },
    {
        "name": "William Zavala",
        "region": "East",
        "total_sales": 10976.0,
        "monthly_breakdown": {
            "Jan": 1250.0,
            "Feb": 1625.0,
            "Mar": 792.0,
            "Apr": 855.0,
            "May": 668.0,
            "Jun": 1119.0,
            "Jul": 742.0,
            "Aug": 840.0,
            "Sep": 511.0,
            "Oct": 1066.0,
            "Nov": 791.0,
            "Dec": 717.0
        },
        "categories": [
            "BKS",
            "CLT"
        ]
    },
    {
        "name": "Brenda Lynn",
        "region": "North",
        "total_sales": 15262.0,
        "monthly_breakdown": {
            "Jan": 1415.0,
            "Feb": 1231.0,
            "Mar": 1086.0,
            "Apr": 604.0,
            "May": 1471.0,
            "Jun": 1138.0,
            "Jul": 1793.0,
            "Aug": 766.0,
            "Sep": 1745.0,
            "Oct": 736.0,
            "Nov": 1335.0,
            "Dec": 1942.0
        },
        "categories": [
            "BKS",
            "CLT",
            "TOY",
            "AUT",
            "FUR"
        ]
    },
    {
        "name": "Sandra Compton",
        "region": "North",
        "total_sales": 15417.0,
        "monthly_breakdown": {
            "Jan": 1839.0,
            "Feb": 1313.0,
            "Mar": 1741.0,
            "Apr": 1106.0,
            "May": 1096.0,
            "Jun": 1785.0,
            "Jul": 1409.0,
            "Aug": 517.0,
            "Sep": 1890.0,
            "Oct": 1444.0,
            "Nov": 710.0,
            "Dec": 567.0
        },
        "categories": [
            "ELE",
            "CLT",
            "AUT",
            "BKS",
            "HOM"
        ]
    },
    {
        "name": "Eddie Flores",
        "region": "North",
        "total_sales": 15331.0,
        "monthly_breakdown": {
            "Jan": 1329.0,
            "Feb": 710.0,
            "Mar": 1620.0,
            "Apr": 1754.0,
            "May": 1693.0,
            "Jun": 506.0,
            "Jul": 553.0,
            "Aug": 1583.0,
            "Sep": 1290.0,
            "Oct": 1240.0,
            "Nov": 1871.0,
            "Dec": 1182.0
        },
        "categories": [
            "SPR"
        ]
    },
    {
        "name": "Daniel Francis",
        "region": "South",
        "total_sales": 13977.0,
        "monthly_breakdown": {
            "Jan": 1350.0,
            "Feb": 688.0,
            "Mar": 595.0,
            "Apr": 1788.0,
            "May": 1079.0,
            "Jun": 590.0,
            "Jul": 1912.0,
            "Aug": 1387.0,
            "Sep": 1424.0,
            "Oct": 663.0,
            "Nov": 1657.0,
            "Dec": 844.0
        },
        "categories": [
            "SPR",
            "HOM",
            "TOY"
        ]
    },
    {
        "name": "Jessica Johnson",
        "region": "East",
        "total_sales": 14963.0,
        "monthly_breakdown": {
            "Jan": 1414.0,
            "Feb": 1573.0,
            "Mar": 1155.0,
            "Apr": 1704.0,
            "May": 1414.0,
            "Jun": 756.0,
            "Jul": 1395.0,
            "Aug": 1363.0,
            "Sep": 1050.0,
            "Oct": 1363.0,
            "Nov": 1187.0,
            "Dec": 589.0
        },
        "categories": [
            "ELE",
            "HOM",
            "CLT",
            "BKS",
            "TOY"
        ]
    },
    {
        "name": "Nathan Miller",
        "region": "West",
        "total_sales": 14334.0,
        "monthly_breakdown": {
            "Jan": 644.0,
            "Feb": 722.0,
            "Mar": 1492.0,
            "Apr": 1276.0,
            "May": 545.0,
            "Jun": 1350.0,
            "Jul": 997.0,
            "Aug": 1397.0,
            "Sep": 999.0,
            "Oct": 1462.0,
            "Nov": 1798.0,
            "Dec": 1652.0
        },
        "categories": [
            "FUR",
            "SPR"
        ]
    },
    {
        "name": "Andrea Watson",
        "region": "North",
        "total_sales": 13942.0,
        "monthly_breakdown": {
            "Jan": 585.0,
            "Feb": 1286.0,
            "Mar": 1965.0,
            "Apr": 544.0,
            "May": 1229.0,
            "Jun": 1697.0,
            "Jul": 534.0,
            "Aug": 1000.0,
            "Sep": 1609.0,
            "Oct": 1470.0,
            "Nov": 939.0,
            "Dec": 1084.0
        },
        "categories": [
            "ELE",
            "AUT",
            "HOM",
            "SPR",
            "BKS"
        ]
    },
    {
        "name": "Kerri Lopez",
        "region": "West",
        "total_sales": 19144.0,
        "monthly_breakdown": {
            "Jan": 1981.0,
            "Feb": 1616.0,
            "Mar": 1424.0,
            "Apr": 1220.0,
            "May": 1347.0,
            "Jun": 1193.0,
            "Jul": 1720.0,
            "Aug": 1767.0,
            "Sep": 1434.0,
            "Oct": 1700.0,
            "Nov": 1820.0,
            "Dec": 1922.0
        },
        "categories": [
            "ELE"
        ]
    },
    {
        "name": "Sandra Wagner",
        "region": "North",
        "total_sales": 16937.0,
        "monthly_breakdown": {
            "Jan": 1254.0,
            "Feb": 1252.0,
            "Mar": 1526.0,
            "Apr": 1564.0,
            "May": 1608.0,
            "Jun": 1237.0,
            "Jul": 1395.0,
            "Aug": 1148.0,
            "Sep": 1421.0,
            "Oct": 1131.0,
            "Nov": 1890.0,
            "Dec": 1511.0
        },
        "categories": [
            "HOM",
            "BKS"
        ]
    },
    {
        "name": "Jason Brown",
        "region": "West",
        "total_sales": 15077.0,
        "monthly_breakdown": {
            "Jan": 955.0,
            "Feb": 1132.0,
            "Mar": 590.0,
            "Apr": 1905.0,
            "May": 1929.0,
            "Jun": 1750.0,
            "Jul": 1984.0,
            "Aug": 782.0,
            "Sep": 527.0,
            "Oct": 1197.0,
            "Nov": 1256.0,
            "Dec": 1070.0
        },
        "categories": [
            "AUT",
            "FUR",
            "TOY"
        ]
    },
    {
        "name": "Lori Torres",
        "region": "Central",
        "total_sales": 12929.0,
        "monthly_breakdown": {
            "Jan": 536.0,
            "Feb": 879.0,
            "Mar": 1657.0,
            "Apr": 842.0,
            "May": 1716.0,
            "Jun": 1107.0,
            "Jul": 1438.0,
            "Aug": 1048.0,
            "Sep": 949.0,
            "Oct": 860.0,
            "Nov": 684.0,
            "Dec": 1213.0
        },
        "categories": [
            "AUT"
        ]
    },
    {
        "name": "Karen Ortiz",
        "region": "West",
        "total_sales": 15853.0,
        "monthly_breakdown": {
            "Jan": 1120.0,
            "Feb": 1606.0,
            "Mar": 1262.0,
            "Apr": 1835.0,
            "May": 928.0,
            "Jun": 1049.0,
            "Jul": 1040.0,
            "Aug": 1492.0,
            "Sep": 1034.0,
            "Oct": 2000.0,
            "Nov": 875.0,
            "Dec": 1612.0
        },
        "categories": [
            "TOY",
            "BKS",
            "ELE",
            "AUT"
        ]
    },
    {
        "name": "Katie Perez",
        "region": "North",
        "total_sales": 11907.0,
        "monthly_breakdown": {
            "Jan": 1056.0,
            "Feb": 704.0,
            "Mar": 1104.0,
            "Apr": 509.0,
            "May": 789.0,
            "Jun": 1356.0,
            "Jul": 1653.0,
            "Aug": 645.0,
            "Sep": 898.0,
            "Oct": 925.0,
            "Nov": 1186.0,
            "Dec": 1082.0
        },
        "categories": [
            "ELE"
        ]
    },
    {
        "name": "Dustin Jones",
        "region": "East",
        "total_sales": 13980.0,
        "monthly_breakdown": {
            "Jan": 1140.0,
            "Feb": 553.0,
            "Mar": 820.0,
            "Apr": 1771.0,
            "May": 1049.0,
            "Jun": 853.0,
            "Jul": 1789.0,
            "Aug": 1010.0,
            "Sep": 860.0,
            "Oct": 1835.0,
            "Nov": 822.0,
            "Dec": 1478.0
        },
        "categories": [
            "AUT",
            "FUR",
            "TOY"
        ]
    },
    {
        "name": "Heather Cook",
        "region": "North",
        "total_sales": 14773.0,
        "monthly_breakdown": {
            "Jan": 558.0,
            "Feb": 1834.0,
            "Mar": 1990.0,
            "Apr": 1534.0,
            "May": 809.0,
            "Jun": 583.0,
            "Jul": 917.0,
            "Aug": 1433.0,
            "Sep": 553.0,
            "Oct": 1790.0,
            "Nov": 1411.0,
            "Dec": 1361.0
        },
        "categories": [
            "BKS",
            "HOM",
            "ELE"
        ]
    },
    {
        "name": "Adrian Aguilar",
        "region": "West",
        "total_sales": 16405.0,
        "monthly_breakdown": {
            "Jan": 1830.0,
            "Feb": 1533.0,
            "Mar": 1560.0,
            "Apr": 689.0,
            "May": 1106.0,
            "Jun": 600.0,
            "Jul": 1504.0,
            "Aug": 1630.0,
            "Sep": 1021.0,
            "Oct": 1907.0,
            "Nov": 1250.0,
            "Dec": 1775.0
        },
        "categories": [
            "AUT",
            "SPR"
        ]
    },
    {
        "name": "Catherine Clark",
        "region": "East",
        "total_sales": 13514.0,
        "monthly_breakdown": {
            "Jan": 1243.0,
            "Feb": 720.0,
            "Mar": 1395.0,
            "Apr": 1590.0,
            "May": 1702.0,
            "Jun": 531.0,
            "Jul": 805.0,
            "Aug": 703.0,
            "Sep": 1802.0,
            "Oct": 888.0,
            "Nov": 653.0,
            "Dec": 1482.0
        },
        "categories": [
            "FUR",
            "SPR",
            "CLT",
            "TOY",
            "HOM"
        ]
    },
    {
        "name": "Catherine Pierce",
        "region": "South",
        "total_sales": 16013.0,
        "monthly_breakdown": {
            "Jan": 627.0,
            "Feb": 1369.0,
            "Mar": 1224.0,
            "Apr": 1011.0,
            "May": 1996.0,
            "Jun": 1090.0,
            "Jul": 1023.0,
            "Aug": 812.0,
            "Sep": 1282.0,
            "Oct": 1886.0,
            "Nov": 1943.0,
            "Dec": 1750.0
        },
        "categories": [
            "BKS",
            "FUR"
        ]
    },
    {
        "name": "Mitchell Camacho",
        "region": "Central",
        "total_sales": 14174.0,
        "monthly_breakdown": {
            "Jan": 1041.0,
            "Feb": 1668.0,
            "Mar": 912.0,
            "Apr": 1164.0,
            "May": 1490.0,
            "Jun": 1017.0,
            "Jul": 1331.0,
            "Aug": 581.0,
            "Sep": 1065.0,
            "Oct": 1515.0,
            "Nov": 975.0,
            "Dec": 1415.0
        },
        "categories": [
            "TOY",
            "AUT",
            "ELE"
        ]
    },
    {
        "name": "Joan Craig",
        "region": "North",
        "total_sales": 16057.0,
        "monthly_breakdown": {
            "Jan": 519.0,
            "Feb": 1899.0,
            "Mar": 1105.0,
            "Apr": 978.0,
            "May": 1094.0,
            "Jun": 1506.0,
            "Jul": 1776.0,
            "Aug": 1729.0,
            "Sep": 1517.0,
            "Oct": 560.0,
            "Nov": 1939.0,
            "Dec": 1435.0
        },
        "categories": [
            "SPR",
            "CLT"
        ]
    },
    {
        "name": "James Hicks",
        "region": "West",
        "total_sales": 15768.0,
        "monthly_breakdown": {
            "Jan": 986.0,
            "Feb": 1997.0,
            "Mar": 884.0,
            "Apr": 951.0,
            "May": 1381.0,
            "Jun": 809.0,
            "Jul": 1168.0,
            "Aug": 1287.0,
            "Sep": 855.0,
            "Oct": 1979.0,
            "Nov": 1679.0,
            "Dec": 1792.0
        },
        "categories": [
            "TOY"
        ]
    },
    {
        "name": "Melissa Perez",
        "region": "West",
        "total_sales": 14131.0,
        "monthly_breakdown": {
            "Jan": 844.0,
            "Feb": 1669.0,
            "Mar": 1240.0,
            "Apr": 707.0,
            "May": 757.0,
            "Jun": 1906.0,
            "Jul": 851.0,
            "Aug": 1673.0,
            "Sep": 1154.0,
            "Oct": 977.0,
            "Nov": 1457.0,
            "Dec": 896.0
        },
        "categories": [
            "SPR",
            "CLT",
            "AUT",
            "HOM",
            "BKS"
        ]
    },
    {
        "name": "Danny Berry",
        "region": "East",
        "total_sales": 15481.0,
        "monthly_breakdown": {
            "Jan": 1080.0,
            "Feb": 508.0,
            "Mar": 1987.0,
            "Apr": 832.0,
            "May": 1656.0,
            "Jun": 1306.0,
            "Jul": 1201.0,
            "Aug": 1767.0,
            "Sep": 1291.0,
            "Oct": 893.0,
            "Nov": 1099.0,
            "Dec": 1861.0
        },
        "categories": [
            "BKS",
            "SPR",
            "FUR",
            "TOY"
        ]
    },
    {
        "name": "Cynthia Gutierrez",
        "region": "North",
        "total_sales": 15532.0,
        "monthly_breakdown": {
            "Jan": 578.0,
            "Feb": 1853.0,
            "Mar": 965.0,
            "Apr": 1935.0,
            "May": 783.0,
            "Jun": 1915.0,
            "Jul": 1001.0,
            "Aug": 1358.0,
            "Sep": 1310.0,
            "Oct": 1574.0,
            "Nov": 905.0,
            "Dec": 1355.0
        },
        "categories": [
            "ELE"
        ]
    },
    {
        "name": "Renee Cortez",
        "region": "Central",
        "total_sales": 17633.0,
        "monthly_breakdown": {
            "Jan": 1912.0,
            "Feb": 1749.0,
            "Mar": 1762.0,
            "Apr": 1087.0,
            "May": 1203.0,
            "Jun": 1955.0,
            "Jul": 1779.0,
            "Aug": 1958.0,
            "Sep": 625.0,
            "Oct": 1629.0,
            "Nov": 1200.0,
            "Dec": 774.0
        },
        "categories": [
            "TOY",
            "CLT",
            "AUT",
            "FUR"
        ]
    },
    {
        "name": "Lisa Rodriguez",
        "region": "East",
        "total_sales": 16076.0,
        "monthly_breakdown": {
            "Jan": 1865.0,
            "Feb": 1315.0,
            "Mar": 1069.0,
            "Apr": 591.0,
            "May": 1348.0,
            "Jun": 1955.0,
            "Jul": 1866.0,
            "Aug": 1266.0,
            "Sep": 710.0,
            "Oct": 738.0,
            "Nov": 1896.0,
            "Dec": 1457.0
        },
        "categories": [
            "ELE",
            "SPR",
            "FUR",
            "CLT",
            "BKS"
        ]
    },
    {
        "name": "Thomas Black MD",
        "region": "Central",
        "total_sales": 15920.0,
        "monthly_breakdown": {
            "Jan": 538.0,
            "Feb": 1709.0,
            "Mar": 1754.0,
            "Apr": 1329.0,
            "May": 973.0,
            "Jun": 890.0,
            "Jul": 1951.0,
            "Aug": 654.0,
            "Sep": 1252.0,
            "Oct": 1861.0,
            "Nov": 1727.0,
            "Dec": 1282.0
        },
        "categories": [
            "ELE",
            "HOM",
            "SPR",
            "CLT",
            "BKS"
        ]
    },
    {
        "name": "Amanda Brewer",
        "region": "Central",
        "total_sales": 14700.0,
        "monthly_breakdown": {
            "Jan": 1141.0,
            "Feb": 1249.0,
            "Mar": 1233.0,
            "Apr": 1786.0,
            "May": 1075.0,
            "Jun": 1283.0,
            "Jul": 1470.0,
            "Aug": 1748.0,
            "Sep": 812.0,
            "Oct": 1051.0,
            "Nov": 973.0,
            "Dec": 879.0
        },
        "categories": [
            "FUR",
            "ELE",
            "HOM"
        ]
    },
    {
        "name": "Denise Meyer",
        "region": "North",
        "total_sales": 16636.0,
        "monthly_breakdown": {
            "Jan": 1554.0,
            "Feb": 827.0,
            "Mar": 591.0,
            "Apr": 1594.0,
            "May": 1635.0,
            "Jun": 598.0,
            "Jul": 1648.0,
            "Aug": 1949.0,
            "Sep": 1625.0,
            "Oct": 1835.0,
            "Nov": 1622.0,
            "Dec": 1158.0
        },
        "categories": [
            "BKS",
            "TOY",
            "SPR",
            "ELE",
            "FUR"
        ]
    },
    {
        "name": "Sheri Hayes",
        "region": "West",
        "total_sales": 12746.0,
        "monthly_breakdown": {
            "Jan": 1422.0,
            "Feb": 721.0,
            "Mar": 1428.0,
            "Apr": 963.0,
            "May": 1176.0,
            "Jun": 1124.0,
            "Jul": 1342.0,
            "Aug": 609.0,
            "Sep": 1026.0,
            "Oct": 1522.0,
            "Nov": 901.0,
            "Dec": 512.0
        },
        "categories": [
            "ELE"
        ]
    },
    {
        "name": "Brian Hurley",
        "region": "Central",
        "total_sales": 14042.0,
        "monthly_breakdown": {
            "Jan": 629.0,
            "Feb": 1823.0,
            "Mar": 698.0,
            "Apr": 1266.0,
            "May": 1133.0,
            "Jun": 1179.0,
            "Jul": 932.0,
            "Aug": 1142.0,
            "Sep": 1678.0,
            "Oct": 874.0,
            "Nov": 1269.0,
            "Dec": 1419.0
        },
        "categories": [
            "CLT",
            "FUR"
        ]
    },
    {
        "name": "Shawn Jones",
        "region": "South",
        "total_sales": 14249.0,
        "monthly_breakdown": {
            "Jan": 593.0,
            "Feb": 1075.0,
            "Mar": 1899.0,
            "Apr": 688.0,
            "May": 603.0,
            "Jun": 1611.0,
            "Jul": 677.0,
            "Aug": 784.0,
            "Sep": 1210.0,
            "Oct": 1930.0,
            "Nov": 1722.0,
            "Dec": 1457.0
        },
        "categories": [
            "HOM",
            "BKS"
        ]
    },
    {
        "name": "Diane Parks",
        "region": "South",
        "total_sales": 12623.0,
        "monthly_breakdown": {
            "Jan": 1056.0,
            "Feb": 655.0,
            "Mar": 1002.0,
            "Apr": 723.0,
            "May": 907.0,
            "Jun": 1539.0,
            "Jul": 944.0,
            "Aug": 1178.0,
            "Sep": 1430.0,
            "Oct": 1744.0,
            "Nov": 651.0,
            "Dec": 794.0
        },
        "categories": [
            "FUR"
        ]
    },
    {
        "name": "Timothy Santana",
        "region": "Central",
        "total_sales": 16867.0,
        "monthly_breakdown": {
            "Jan": 599.0,
            "Feb": 1444.0,
            "Mar": 1570.0,
            "Apr": 1296.0,
            "May": 1842.0,
            "Jun": 1234.0,
            "Jul": 1250.0,
            "Aug": 1597.0,
            "Sep": 1083.0,
            "Oct": 1969.0,
            "Nov": 1239.0,
            "Dec": 1744.0
        },
        "categories": [
            "FUR",
            "AUT"
        ]
    },
    {
        "name": "Kevin Wood",
        "region": "South",
        "total_sales": 16392.0,
        "monthly_breakdown": {
            "Jan": 1703.0,
            "Feb": 647.0,
            "Mar": 1777.0,
            "Apr": 1251.0,
            "May": 1883.0,
            "Jun": 1963.0,
            "Jul": 734.0,
            "Aug": 1678.0,
            "Sep": 847.0,
            "Oct": 1402.0,
            "Nov": 550.0,
            "Dec": 1957.0
        },
        "categories": [
            "HOM"
        ]
    },
    {
        "name": "Michelle Smith",
        "region": "South",
        "total_sales": 14235.0,
        "monthly_breakdown": {
            "Jan": 811.0,
            "Feb": 794.0,
            "Mar": 1713.0,
            "Apr": 1168.0,
            "May": 761.0,
            "Jun": 795.0,
            "Jul": 1647.0,
            "Aug": 1140.0,
            "Sep": 1542.0,
            "Oct": 1421.0,
            "Nov": 1809.0,
            "Dec": 634.0
        },
        "categories": [
            "CLT",
            "AUT"
        ]
    },
    {
        "name": "Tiffany Gonzales",
        "region": "Central",
        "total_sales": 14560.0,
        "monthly_breakdown": {
            "Jan": 818.0,
            "Feb": 551.0,
            "Mar": 501.0,
            "Apr": 1004.0,
            "May": 1119.0,
            "Jun": 1196.0,
            "Jul": 1741.0,
            "Aug": 1665.0,
            "Sep": 1678.0,
            "Oct": 1743.0,
            "Nov": 1668.0,
            "Dec": 876.0
        },
        "categories": [
            "HOM",
            "BKS",
            "SPR"
        ]
    },
    {
        "name": "Sara Atkins",
        "region": "Central",
        "total_sales": 16838.0,
        "monthly_breakdown": {
            "Jan": 1724.0,
            "Feb": 1658.0,
            "Mar": 1883.0,
            "Apr": 1477.0,
            "May": 1964.0,
            "Jun": 1137.0,
            "Jul": 1340.0,
            "Aug": 1686.0,
            "Sep": 1042.0,
            "Oct": 749.0,
            "Nov": 1624.0,
            "Dec": 554.0
        },
        "categories": [
            "TOY",
            "BKS",
            "ELE"
        ]
    },
    {
        "name": "Stephen Harrington",
        "region": "East",
        "total_sales": 13646.0,
        "monthly_breakdown": {
            "Jan": 794.0,
            "Feb": 1819.0,
            "Mar": 807.0,
            "Apr": 596.0,
            "May": 1098.0,
            "Jun": 1101.0,
            "Jul": 1718.0,
            "Aug": 729.0,
            "Sep": 1163.0,
            "Oct": 1339.0,
            "Nov": 1641.0,
            "Dec": 841.0
        },
        "categories": [
            "CLT",
            "TOY",
            "BKS",
            "FUR"
        ]
    },
    {
        "name": "Ruth Mcmillan",
        "region": "West",
        "total_sales": 13685.0,
        "monthly_breakdown": {
            "Jan": 1059.0,
            "Feb": 1168.0,
            "Mar": 730.0,
            "Apr": 906.0,
            "May": 1315.0,
            "Jun": 1803.0,
            "Jul": 1625.0,
            "Aug": 1217.0,
            "Sep": 856.0,
            "Oct": 551.0,
            "Nov": 1050.0,
            "Dec": 1405.0
        },
        "categories": [
            "FUR",
            "BKS"
        ]
    },
    {
        "name": "Robert Salas",
        "region": "East",
        "total_sales": 14223.0,
        "monthly_breakdown": {
            "Jan": 653.0,
            "Feb": 1275.0,
            "Mar": 1015.0,
            "Apr": 783.0,
            "May": 1113.0,
            "Jun": 1441.0,
            "Jul": 1242.0,
            "Aug": 957.0,
            "Sep": 1280.0,
            "Oct": 1893.0,
            "Nov": 982.0,
            "Dec": 1589.0
        },
        "categories": [
            "CLT",
            "SPR",
            "TOY",
            "FUR",
            "ELE"
        ]
    },
    {
        "name": "Robert Rose",
        "region": "East",
        "total_sales": 14853.0,
        "monthly_breakdown": {
            "Jan": 1109.0,
            "Feb": 542.0,
            "Mar": 969.0,
            "Apr": 1587.0,
            "May": 724.0,
            "Jun": 1696.0,
            "Jul": 1399.0,
            "Aug": 1379.0,
            "Sep": 1295.0,
            "Oct": 1682.0,
            "Nov": 983.0,
            "Dec": 1488.0
        },
        "categories": [
            "AUT"
        ]
    },
    {
        "name": "Geoffrey Clarke",
        "region": "East",
        "total_sales": 14713.0,
        "monthly_breakdown": {
            "Jan": 1101.0,
            "Feb": 1351.0,
            "Mar": 1169.0,
            "Apr": 615.0,
            "May": 1537.0,
            "Jun": 593.0,
            "Jul": 1425.0,
            "Aug": 887.0,
            "Sep": 1845.0,
            "Oct": 1513.0,
            "Nov": 1257.0,
            "Dec": 1420.0
        },
        "categories": [
            "SPR",
            "BKS"
        ]
    },
    {
        "name": "Catherine Kaiser",
        "region": "South",
        "total_sales": 15304.0,
        "monthly_breakdown": {
            "Jan": 722.0,
            "Feb": 599.0,
            "Mar": 608.0,
            "Apr": 1796.0,
            "May": 1673.0,
            "Jun": 1752.0,
            "Jul": 1434.0,
            "Aug": 1349.0,
            "Sep": 1980.0,
            "Oct": 1241.0,
            "Nov": 1345.0,
            "Dec": 805.0
        },
        "categories": [
            "CLT",
            "BKS",
            "HOM",
            "AUT",
            "SPR"
        ]
    },
    {
        "name": "Kristi Thompson",
        "region": "South",
        "total_sales": 15194.0,
        "monthly_breakdown": {
            "Jan": 540.0,
            "Feb": 1474.0,
            "Mar": 1287.0,
            "Apr": 782.0,
            "May": 1870.0,
            "Jun": 1996.0,
            "Jul": 1425.0,
            "Aug": 1883.0,
            "Sep": 747.0,
            "Oct": 1201.0,
            "Nov": 1239.0,
            "Dec": 750.0
        },
        "categories": [
            "CLT",
            "AUT",
            "ELE",
            "HOM",
            "SPR"
        ]
    },
    {
        "name": "Todd Curry",
        "region": "East",
        "total_sales": 14998.0,
        "monthly_breakdown": {
            "Jan": 1257.0,
            "Feb": 1545.0,
            "Mar": 1962.0,
            "Apr": 699.0,
            "May": 1017.0,
            "Jun": 1633.0,
            "Jul": 1590.0,
            "Aug": 701.0,
            "Sep": 1094.0,
            "Oct": 1527.0,
            "Nov": 1170.0,
            "Dec": 803.0
        },
        "categories": [
            "BKS",
            "ELE"
        ]
    },
    {
        "name": "Tamara Christian",
        "region": "South",
        "total_sales": 15279.0,
        "monthly_breakdown": {
            "Jan": 672.0,
            "Feb": 1337.0,
            "Mar": 1228.0,
            "Apr": 1691.0,
            "May": 1210.0,
            "Jun": 1139.0,
            "Jul": 1039.0,
            "Aug": 1836.0,
            "Sep": 1579.0,
            "Oct": 936.0,
            "Nov": 769.0,
            "Dec": 1843.0
        },
        "categories": [
            "ELE",
            "CLT",
            "FUR",
            "AUT",
            "BKS"
        ]
    },
    {
        "name": "Steven Carter",
        "region": "Central",
        "total_sales": 15571.0,
        "monthly_breakdown": {
            "Jan": 1918.0,
            "Feb": 1027.0,
            "Mar": 1323.0,
            "Apr": 1698.0,
            "May": 858.0,
            "Jun": 1379.0,
            "Jul": 1782.0,
            "Aug": 621.0,
            "Sep": 942.0,
            "Oct": 814.0,
            "Nov": 1265.0,
            "Dec": 1944.0
        },
        "categories": [
            "ELE",
            "FUR"
        ]
    },
    {
        "name": "Christopher Ramos",
        "region": "North",
        "total_sales": 13864.0,
        "monthly_breakdown": {
            "Jan": 517.0,
            "Feb": 692.0,
            "Mar": 837.0,
            "Apr": 1117.0,
            "May": 824.0,
            "Jun": 1993.0,
            "Jul": 964.0,
            "Aug": 1432.0,
            "Sep": 1477.0,
            "Oct": 1381.0,
            "Nov": 1162.0,
            "Dec": 1468.0
        },
        "categories": [
            "ELE",
            "HOM",
            "FUR",
            "AUT"
        ]
    },
    {
        "name": "Shari Espinoza",
        "region": "North",
        "total_sales": 16959.0,
        "monthly_breakdown": {
            "Jan": 1432.0,
            "Feb": 1276.0,
            "Mar": 1687.0,
            "Apr": 1498.0,
            "May": 1798.0,
            "Jun": 1527.0,
            "Jul": 671.0,
            "Aug": 1129.0,
            "Sep": 1760.0,
            "Oct": 838.0,
            "Nov": 1525.0,
            "Dec": 1818.0
        },
        "categories": [
            "CLT",
            "TOY"
        ]
    },
    {
        "name": "Carlos Wilson",
        "region": "West",
        "total_sales": 14681.0,
        "monthly_breakdown": {
            "Jan": 1083.0,
            "Feb": 1289.0,
            "Mar": 1584.0,
            "Apr": 1752.0,
            "May": 1485.0,
            "Jun": 1580.0,
            "Jul": 1229.0,
            "Aug": 1893.0,
            "Sep": 608.0,
            "Oct": 621.0,
            "Nov": 764.0,
            "Dec": 793.0
        },
        "categories": [
            "AUT",
            "SPR"
        ]
    },
    {
        "name": "Mercedes Daniels",
        "region": "West",
        "total_sales": 15087.0,
        "monthly_breakdown": {
            "Jan": 1760.0,
            "Feb": 530.0,
            "Mar": 565.0,
            "Apr": 820.0,
            "May": 1223.0,
            "Jun": 1819.0,
            "Jul": 828.0,
            "Aug": 1992.0,
            "Sep": 1978.0,
            "Oct": 1236.0,
            "Nov": 524.0,
            "Dec": 1812.0
        },
        "categories": [
            "ELE"
        ]
    },
    {
        "name": "Kimberly White",
        "region": "Central",
        "total_sales": 14695.0,
        "monthly_breakdown": {
            "Jan": 1414.0,
            "Feb": 1260.0,
            "Mar": 1139.0,
            "Apr": 1257.0,
            "May": 1938.0,
            "Jun": 1636.0,
            "Jul": 845.0,
            "Aug": 832.0,
            "Sep": 752.0,
            "Oct": 1981.0,
            "Nov": 955.0,
            "Dec": 686.0
        },
        "categories": [
            "TOY"
        ]
    },
    {
        "name": "Anna Edwards",
        "region": "East",
        "total_sales": 14414.0,
        "monthly_breakdown": {
            "Jan": 1340.0,
            "Feb": 1115.0,
            "Mar": 1092.0,
            "Apr": 855.0,
            "May": 871.0,
            "Jun": 666.0,
            "Jul": 1838.0,
            "Aug": 969.0,
            "Sep": 731.0,
            "Oct": 1609.0,
            "Nov": 1567.0,
            "Dec": 1761.0
        },
        "categories": [
            "FUR",
            "SPR",
            "ELE",
            "HOM",
            "BKS"
        ]
    },
    {
        "name": "Gregory Sexton",
        "region": "Central",
        "total_sales": 16256.0,
        "monthly_breakdown": {
            "Jan": 1270.0,
            "Feb": 1491.0,
            "Mar": 1700.0,
            "Apr": 680.0,
            "May": 1889.0,
            "Jun": 518.0,
            "Jul": 1762.0,
            "Aug": 987.0,
            "Sep": 1898.0,
            "Oct": 1247.0,
            "Nov": 1536.0,
            "Dec": 1278.0
        },
        "categories": [
            "SPR"
        ]
    },
    {
        "name": "Leah Flores",
        "region": "West",
        "total_sales": 16409.0,
        "monthly_breakdown": {
            "Jan": 1634.0,
            "Feb": 537.0,
            "Mar": 1849.0,
            "Apr": 1990.0,
            "May": 817.0,
            "Jun": 1543.0,
            "Jul": 1220.0,
            "Aug": 1029.0,
            "Sep": 1262.0,
            "Oct": 1611.0,
            "Nov": 1924.0,
            "Dec": 993.0
        },
        "categories": [
            "HOM",
            "TOY"
        ]
    },
    {
        "name": "David Hess",
        "region": "South",
        "total_sales": 14645.0,
        "monthly_breakdown": {
            "Jan": 1422.0,
            "Feb": 1621.0,
            "Mar": 963.0,
            "Apr": 965.0,
            "May": 523.0,
            "Jun": 1011.0,
            "Jul": 776.0,
            "Aug": 1312.0,
            "Sep": 1332.0,
            "Oct": 1433.0,
            "Nov": 1309.0,
            "Dec": 1978.0
        },
        "categories": [
            "AUT",
            "FUR",
            "BKS",
            "HOM",
            "ELE"
        ]
    },
    {
        "name": "Kristina Carr",
        "region": "North",
        "total_sales": 13892.0,
        "monthly_breakdown": {
            "Jan": 1754.0,
            "Feb": 1154.0,
            "Mar": 709.0,
            "Apr": 1591.0,
            "May": 1332.0,
            "Jun": 915.0,
            "Jul": 763.0,
            "Aug": 1117.0,
            "Sep": 612.0,
            "Oct": 781.0,
            "Nov": 1685.0,
            "Dec": 1479.0
        },
        "categories": [
            "SPR",
            "ELE",
            "TOY"
        ]
    },
    {
        "name": "Monica Brown",
        "region": "East",
        "total_sales": 15139.0,
        "monthly_breakdown": {
            "Jan": 840.0,
            "Feb": 593.0,
            "Mar": 1514.0,
            "Apr": 1940.0,
            "May": 1089.0,
            "Jun": 994.0,
            "Jul": 1749.0,
            "Aug": 1292.0,
            "Sep": 886.0,
            "Oct": 1013.0,
            "Nov": 1527.0,
            "Dec": 1702.0
        },
        "categories": [
            "CLT",
            "BKS",
            "HOM",
            "FUR"
        ]
    },
    {
        "name": "Jessica Taylor",
        "region": "North",
        "total_sales": 15923.0,
        "monthly_breakdown": {
            "Jan": 1713.0,
            "Feb": 1156.0,
            "Mar": 1100.0,
            "Apr": 1063.0,
            "May": 849.0,
            "Jun": 1701.0,
            "Jul": 1480.0,
            "Aug": 1855.0,
            "Sep": 1748.0,
            "Oct": 631.0,
            "Nov": 839.0,
            "Dec": 1788.0
        },
        "categories": [
            "SPR",
            "FUR",
            "AUT",
            "TOY",
            "ELE"
        ]
    },
    {
        "name": "Christopher Luna",
        "region": "East",
        "total_sales": 13238.0,
        "monthly_breakdown": {
            "Jan": 952.0,
            "Feb": 1241.0,
            "Mar": 1413.0,
            "Apr": 613.0,
            "May": 1394.0,
            "Jun": 998.0,
            "Jul": 927.0,
            "Aug": 986.0,
            "Sep": 1896.0,
            "Oct": 587.0,
            "Nov": 974.0,
            "Dec": 1257.0
        },
        "categories": [
            "ELE"
        ]
    },
    {
        "name": "John Stein",
        "region": "North",
        "total_sales": 17079.0,
        "monthly_breakdown": {
            "Jan": 1564.0,
            "Feb": 1749.0,
            "Mar": 1231.0,
            "Apr": 797.0,
            "May": 1739.0,
            "Jun": 1548.0,
            "Jul": 1978.0,
            "Aug": 885.0,
            "Sep": 1182.0,
            "Oct": 1512.0,
            "Nov": 1666.0,
            "Dec": 1228.0
        },
        "categories": [
            "HOM"
        ]
    },
    {
        "name": "Patrick Warren",
        "region": "East",
        "total_sales": 17461.0,
        "monthly_breakdown": {
            "Jan": 650.0,
            "Feb": 1522.0,
            "Mar": 1909.0,
            "Apr": 1337.0,
            "May": 1455.0,
            "Jun": 1986.0,
            "Jul": 1720.0,
            "Aug": 1521.0,
            "Sep": 719.0,
            "Oct": 1040.0,
            "Nov": 1744.0,
            "Dec": 1858.0
        },
        "categories": [
            "HOM",
            "FUR",
            "BKS"
        ]
    },
    {
        "name": "Lauren Walsh",
        "region": "West",
        "total_sales": 12456.0,
        "monthly_breakdown": {
            "Jan": 1245.0,
            "Feb": 1463.0,
            "Mar": 1310.0,
            "Apr": 1036.0,
            "May": 633.0,
            "Jun": 600.0,
            "Jul": 1351.0,
            "Aug": 1022.0,
            "Sep": 978.0,
            "Oct": 1086.0,
            "Nov": 637.0,
            "Dec": 1095.0
        },
        "categories": [
            "ELE",
            "SPR",
            "CLT"
        ]
    },
    {
        "name": "John Richards IV",
        "region": "Central",
        "total_sales": 12805.0,
        "monthly_breakdown": {
            "Jan": 647.0,
            "Feb": 835.0,
            "Mar": 517.0,
            "Apr": 891.0,
            "May": 1431.0,
            "Jun": 844.0,
            "Jul": 1239.0,
            "Aug": 1508.0,
            "Sep": 1909.0,
            "Oct": 856.0,
            "Nov": 856.0,
            "Dec": 1272.0
        },
        "categories": [
            "BKS",
            "SPR",
            "CLT",
            "FUR",
            "AUT"
        ]
    },
    {
        "name": "Nicole Smith",
        "region": "West",
        "total_sales": 15744.0,
        "monthly_breakdown": {
            "Jan": 1803.0,
            "Feb": 1989.0,
            "Mar": 872.0,
            "Apr": 1542.0,
            "May": 1631.0,
            "Jun": 1635.0,
            "Jul": 1101.0,
            "Aug": 1158.0,
            "Sep": 1302.0,
            "Oct": 808.0,
            "Nov": 568.0,
            "Dec": 1335.0
        },
        "categories": [
            "ELE",
            "TOY",
            "FUR"
        ]
    },
    {
        "name": "Tanner Rhodes",
        "region": "Central",
        "total_sales": 15136.0,
        "monthly_breakdown": {
            "Jan": 1041.0,
            "Feb": 1159.0,
            "Mar": 1377.0,
            "Apr": 529.0,
            "May": 1564.0,
            "Jun": 1096.0,
            "Jul": 1624.0,
            "Aug": 1492.0,
            "Sep": 1528.0,
            "Oct": 1477.0,
            "Nov": 745.0,
            "Dec": 1504.0
        },
        "categories": [
            "BKS",
            "SPR",
            "ELE"
        ]
    },
    {
        "name": "Michael Hall",
        "region": "West",
        "total_sales": 17637.0,
        "monthly_breakdown": {
            "Jan": 1344.0,
            "Feb": 1140.0,
            "Mar": 1780.0,
            "Apr": 1811.0,
            "May": 1921.0,
            "Jun": 1238.0,
            "Jul": 1116.0,
            "Aug": 1203.0,
            "Sep": 1217.0,
            "Oct": 1367.0,
            "Nov": 1635.0,
            "Dec": 1865.0
        },
        "categories": [
            "FUR",
            "ELE",
            "CLT",
            "BKS"
        ]
    },
    {
        "name": "Amanda Cameron",
        "region": "North",
        "total_sales": 15878.0,
        "monthly_breakdown": {
            "Jan": 1579.0,
            "Feb": 1337.0,
            "Mar": 593.0,
            "Apr": 836.0,
            "May": 1123.0,
            "Jun": 1310.0,
            "Jul": 1845.0,
            "Aug": 1984.0,
            "Sep": 1941.0,
            "Oct": 1422.0,
            "Nov": 917.0,
            "Dec": 991.0
        },
        "categories": [
            "SPR",
            "BKS",
            "HOM"
        ]
    },
    {
        "name": "Amanda Shaw",
        "region": "South",
        "total_sales": 14414.0,
        "monthly_breakdown": {
            "Jan": 1601.0,
            "Feb": 1537.0,
            "Mar": 1589.0,
            "Apr": 1565.0,
            "May": 513.0,
            "Jun": 557.0,
            "Jul": 1380.0,
            "Aug": 634.0,
            "Sep": 1053.0,
            "Oct": 1794.0,
            "Nov": 522.0,
            "Dec": 1669.0
        },
        "categories": [
            "CLT",
            "TOY",
            "AUT",
            "SPR"
        ]
    },
    {
        "name": "Kristin Wall",
        "region": "Central",
        "total_sales": 15727.0,
        "monthly_breakdown": {
            "Jan": 1086.0,
            "Feb": 1067.0,
            "Mar": 1860.0,
            "Apr": 726.0,
            "May": 1038.0,
            "Jun": 720.0,
            "Jul": 1935.0,
            "Aug": 1295.0,
            "Sep": 1534.0,
            "Oct": 864.0,
            "Nov": 1870.0,
            "Dec": 1732.0
        },
        "categories": [
            "AUT",
            "SPR",
            "TOY",
            "ELE",
            "BKS"
        ]
    },
    {
        "name": "Matthew Chan",
        "region": "Central",
        "total_sales": 15419.0,
        "monthly_breakdown": {
            "Jan": 1146.0,
            "Feb": 1744.0,
            "Mar": 627.0,
            "Apr": 544.0,
            "May": 604.0,
            "Jun": 1974.0,
            "Jul": 1273.0,
            "Aug": 1701.0,
            "Sep": 1703.0,
            "Oct": 1954.0,
            "Nov": 1263.0,
            "Dec": 886.0
        },
        "categories": [
            "FUR"
        ]
    },
    {
        "name": "Anthony Holder",
        "region": "West",
        "total_sales": 14381.0,
        "monthly_breakdown": {
            "Jan": 959.0,
            "Feb": 797.0,
            "Mar": 731.0,
            "Apr": 865.0,
            "May": 1371.0,
            "Jun": 1672.0,
            "Jul": 1728.0,
            "Aug": 763.0,
            "Sep": 1168.0,
            "Oct": 1273.0,
            "Nov": 1921.0,
            "Dec": 1133.0
        },
        "categories": [
            "BKS",
            "CLT",
            "FUR"
        ]
    },
    {
        "name": "Matthew Chapman",
        "region": "Central",
        "total_sales": 14422.0,
        "monthly_breakdown": {
            "Jan": 1033.0,
            "Feb": 1668.0,
            "Mar": 1844.0,
            "Apr": 1587.0,
            "May": 799.0,
            "Jun": 1935.0,
            "Jul": 521.0,
            "Aug": 1158.0,
            "Sep": 586.0,
            "Oct": 1790.0,
            "Nov": 610.0,
            "Dec": 891.0
        },
        "categories": [
            "AUT",
            "TOY"
        ]
    },
    {
        "name": "Ethan Humphrey",
        "region": "South",
        "total_sales": 17275.0,
        "monthly_breakdown": {
            "Jan": 1661.0,
            "Feb": 1963.0,
            "Mar": 1036.0,
            "Apr": 1841.0,
            "May": 1788.0,
            "Jun": 883.0,
            "Jul": 1689.0,
            "Aug": 1780.0,
            "Sep": 663.0,
            "Oct": 903.0,
            "Nov": 1457.0,
            "Dec": 1611.0
        },
        "categories": [
            "SPR"
        ]
    },
    {
        "name": "Kevin Moran",
        "region": "West",
        "total_sales": 17001.0,
        "monthly_breakdown": {
            "Jan": 913.0,
            "Feb": 1023.0,
            "Mar": 1695.0,
            "Apr": 840.0,
            "May": 1933.0,
            "Jun": 1690.0,
            "Jul": 1775.0,
            "Aug": 1114.0,
            "Sep": 1967.0,
            "Oct": 1661.0,
            "Nov": 1435.0,
            "Dec": 955.0
        },
        "categories": [
            "TOY"
        ]
    },
    {
        "name": "Madison Williams",
        "region": "East",
        "total_sales": 15027.0,
        "monthly_breakdown": {
            "Jan": 1196.0,
            "Feb": 865.0,
            "Mar": 1969.0,
            "Apr": 1557.0,
            "May": 596.0,
            "Jun": 1217.0,
            "Jul": 1465.0,
            "Aug": 1479.0,
            "Sep": 570.0,
            "Oct": 1357.0,
            "Nov": 868.0,
            "Dec": 1888.0
        },
        "categories": [
            "BKS",
            "SPR",
            "CLT",
            "HOM",
            "FUR"
        ]
    },
    {
        "name": "Angela Hoover",
        "region": "East",
        "total_sales": 17239.0,
        "monthly_breakdown": {
            "Jan": 1272.0,
            "Feb": 1302.0,
            "Mar": 1948.0,
            "Apr": 1919.0,
            "May": 1543.0,
            "Jun": 1355.0,
            "Jul": 1899.0,
            "Aug": 1412.0,
            "Sep": 1117.0,
            "Oct": 695.0,
            "Nov": 1845.0,
            "Dec": 932.0
        },
        "categories": [
            "BKS",
            "TOY",
            "FUR"
        ]
    },
    {
        "name": "Chase Blevins",
        "region": "West",
        "total_sales": 14910.0,
        "monthly_breakdown": {
            "Jan": 701.0,
            "Feb": 1375.0,
            "Mar": 1016.0,
            "Apr": 640.0,
            "May": 1580.0,
            "Jun": 1425.0,
            "Jul": 972.0,
            "Aug": 1248.0,
            "Sep": 1000.0,
            "Oct": 1564.0,
            "Nov": 1408.0,
            "Dec": 1981.0
        },
        "categories": [
            "HOM"
        ]
    },
    {
        "name": "Donna Charles DDS",
        "region": "Central",
        "total_sales": 15334.0,
        "monthly_breakdown": {
            "Jan": 1245.0,
            "Feb": 613.0,
            "Mar": 1629.0,
            "Apr": 1789.0,
            "May": 1214.0,
            "Jun": 629.0,
            "Jul": 956.0,
            "Aug": 1948.0,
            "Sep": 1287.0,
            "Oct": 1120.0,
            "Nov": 1479.0,
            "Dec": 1425.0
        },
        "categories": [
            "TOY"
        ]
    },
    {
        "name": "Thomas Fuller",
        "region": "North",
        "total_sales": 14214.0,
        "monthly_breakdown": {
            "Jan": 1741.0,
            "Feb": 754.0,
            "Mar": 1789.0,
            "Apr": 1014.0,
            "May": 1069.0,
            "Jun": 1062.0,
            "Jul": 1658.0,
            "Aug": 935.0,
            "Sep": 1328.0,
            "Oct": 826.0,
            "Nov": 587.0,
            "Dec": 1451.0
        },
        "categories": [
            "ELE",
            "SPR"
        ]
    },
    {
        "name": "Jason Ryan",
        "region": "North",
        "total_sales": 16372.0,
        "monthly_breakdown": {
            "Jan": 1503.0,
            "Feb": 1820.0,
            "Mar": 1907.0,
            "Apr": 1520.0,
            "May": 1224.0,
            "Jun": 1716.0,
            "Jul": 1967.0,
            "Aug": 1134.0,
            "Sep": 525.0,
            "Oct": 795.0,
            "Nov": 632.0,
            "Dec": 1629.0
        },
        "categories": [
            "FUR",
            "TOY",
            "CLT",
            "HOM",
            "BKS"
        ]
    },
    {
        "name": "Kevin Hall",
        "region": "South",
        "total_sales": 14499.0,
        "monthly_breakdown": {
            "Jan": 914.0,
            "Feb": 1697.0,
            "Mar": 1310.0,
            "Apr": 1345.0,
            "May": 1719.0,
            "Jun": 1849.0,
            "Jul": 1250.0,
            "Aug": 558.0,
            "Sep": 508.0,
            "Oct": 1487.0,
            "Nov": 1135.0,
            "Dec": 727.0
        },
        "categories": [
            "BKS",
            "SPR",
            "CLT",
            "AUT",
            "TOY"
        ]
    },
    {
        "name": "Tabitha Perry",
        "region": "East",
        "total_sales": 15358.0,
        "monthly_breakdown": {
            "Jan": 1964.0,
            "Feb": 709.0,
            "Mar": 886.0,
            "Apr": 545.0,
            "May": 1012.0,
            "Jun": 1388.0,
            "Jul": 1993.0,
            "Aug": 1952.0,
            "Sep": 964.0,
            "Oct": 1623.0,
            "Nov": 1583.0,
            "Dec": 739.0
        },
        "categories": [
            "FUR"
        ]
    },
    {
        "name": "Michael Davis",
        "region": "South",
        "total_sales": 15234.0,
        "monthly_breakdown": {
            "Jan": 1576.0,
            "Feb": 1134.0,
            "Mar": 1431.0,
            "Apr": 1861.0,
            "May": 1532.0,
            "Jun": 706.0,
            "Jul": 1275.0,
            "Aug": 1014.0,
            "Sep": 1156.0,
            "Oct": 1663.0,
            "Nov": 1272.0,
            "Dec": 614.0
        },
        "categories": [
            "BKS",
            "ELE",
            "SPR"
        ]
    },
    {
        "name": "Stephanie Smith",
        "region": "East",
        "total_sales": 14609.0,
        "monthly_breakdown": {
            "Jan": 1543.0,
            "Feb": 1045.0,
            "Mar": 697.0,
            "Apr": 1144.0,
            "May": 1655.0,
            "Jun": 1910.0,
            "Jul": 797.0,
            "Aug": 1263.0,
            "Sep": 1858.0,
            "Oct": 929.0,
            "Nov": 1180.0,
            "Dec": 588.0
        },
        "categories": [
            "BKS"
        ]
    },
    {
        "name": "Emily Clark",
        "region": "Central",
        "total_sales": 12867.0,
        "monthly_breakdown": {
            "Jan": 821.0,
            "Feb": 982.0,
            "Mar": 1019.0,
            "Apr": 969.0,
            "May": 634.0,
            "Jun": 1055.0,
            "Jul": 1793.0,
            "Aug": 616.0,
            "Sep": 1891.0,
            "Oct": 1199.0,
            "Nov": 566.0,
            "Dec": 1322.0
        },
        "categories": [
            "CLT",
            "BKS",
            "SPR",
            "TOY"
        ]
    },
    {
        "name": "Sandra Daugherty",
        "region": "North",
        "total_sales": 15621.0,
        "monthly_breakdown": {
            "Jan": 1656.0,
            "Feb": 1802.0,
            "Mar": 999.0,
            "Apr": 965.0,
            "May": 1337.0,
            "Jun": 1579.0,
            "Jul": 692.0,
            "Aug": 854.0,
            "Sep": 1792.0,
            "Oct": 1610.0,
            "Nov": 1269.0,
            "Dec": 1066.0
        },
        "categories": [
            "AUT"
        ]
    },
    {
        "name": "Brittany Rodgers",
        "region": "West",
        "total_sales": 18150.0,
        "monthly_breakdown": {
            "Jan": 592.0,
            "Feb": 1908.0,
            "Mar": 1485.0,
            "Apr": 1793.0,
            "May": 681.0,
            "Jun": 1878.0,
            "Jul": 1618.0,
            "Aug": 1433.0,
            "Sep": 1667.0,
            "Oct": 1974.0,
            "Nov": 1703.0,
            "Dec": 1418.0
        },
        "categories": [
            "SPR",
            "TOY"
        ]
    },
    {
        "name": "Emily Cross",
        "region": "South",
        "total_sales": 15157.0,
        "monthly_breakdown": {
            "Jan": 1356.0,
            "Feb": 1222.0,
            "Mar": 738.0,
            "Apr": 662.0,
            "May": 1126.0,
            "Jun": 1153.0,
            "Jul": 1550.0,
            "Aug": 873.0,
            "Sep": 995.0,
            "Oct": 1834.0,
            "Nov": 1867.0,
            "Dec": 1781.0
        },
        "categories": [
            "TOY",
            "ELE",
            "FUR"
        ]
    },
    {
        "name": "Melissa Benson",
        "region": "Central",
        "total_sales": 15034.0,
        "monthly_breakdown": {
            "Jan": 786.0,
            "Feb": 1525.0,
            "Mar": 1727.0,
            "Apr": 2000.0,
            "May": 1214.0,
            "Jun": 920.0,
            "Jul": 944.0,
            "Aug": 897.0,
            "Sep": 1563.0,
            "Oct": 563.0,
            "Nov": 1224.0,
            "Dec": 1671.0
        },
        "categories": [
            "AUT",
            "HOM"
        ]
    },
    {
        "name": "Dana Scott",
        "region": "North",
        "total_sales": 16062.0,
        "monthly_breakdown": {
            "Jan": 1012.0,
            "Feb": 1641.0,
            "Mar": 1363.0,
            "Apr": 1432.0,
            "May": 1412.0,
            "Jun": 1457.0,
            "Jul": 1224.0,
            "Aug": 1543.0,
            "Sep": 1938.0,
            "Oct": 916.0,
            "Nov": 1196.0,
            "Dec": 928.0
        },
        "categories": [
            "FUR",
            "HOM",
            "SPR"
        ]
    },
    {
        "name": "Megan Sanchez",
        "region": "North",
        "total_sales": 15287.0,
        "monthly_breakdown": {
            "Jan": 633.0,
            "Feb": 1294.0,
            "Mar": 1952.0,
            "Apr": 642.0,
            "May": 1319.0,
            "Jun": 1745.0,
            "Jul": 1608.0,
            "Aug": 1616.0,
            "Sep": 1427.0,
            "Oct": 1651.0,
            "Nov": 636.0,
            "Dec": 764.0
        },
        "categories": [
            "HOM",
            "TOY",
            "SPR"
        ]
    },
    {
        "name": "Lori Singleton",
        "region": "Central",
        "total_sales": 11325.0,
        "monthly_breakdown": {
            "Jan": 717.0,
            "Feb": 1514.0,
            "Mar": 869.0,
            "Apr": 567.0,
            "May": 506.0,
            "Jun": 1579.0,
            "Jul": 629.0,
            "Aug": 680.0,
            "Sep": 1575.0,
            "Oct": 664.0,
            "Nov": 1170.0,
            "Dec": 855.0
        },
        "categories": [
            "AUT",
            "CLT"
        ]
    },
    {
        "name": "Adam Schwartz",
        "region": "West",
        "total_sales": 13243.0,
        "monthly_breakdown": {
            "Jan": 1867.0,
            "Feb": 635.0,
            "Mar": 544.0,
            "Apr": 1012.0,
            "May": 613.0,
            "Jun": 906.0,
            "Jul": 1682.0,
            "Aug": 1550.0,
            "Sep": 1326.0,
            "Oct": 1168.0,
            "Nov": 843.0,
            "Dec": 1097.0
        },
        "categories": [
            "HOM",
            "BKS",
            "CLT",
            "ELE"
        ]
    },
    {
        "name": "Kimberly Meyer",
        "region": "North",
        "total_sales": 17503.0,
        "monthly_breakdown": {
            "Jan": 1437.0,
            "Feb": 1320.0,
            "Mar": 1729.0,
            "Apr": 1579.0,
            "May": 1926.0,
            "Jun": 1023.0,
            "Jul": 1005.0,
            "Aug": 1479.0,
            "Sep": 1995.0,
            "Oct": 1920.0,
            "Nov": 594.0,
            "Dec": 1496.0
        },
        "categories": [
            "SPR",
            "ELE",
            "HOM"
        ]
    },
    {
        "name": "Michael Ramos",
        "region": "North",
        "total_sales": 13979.0,
        "monthly_breakdown": {
            "Jan": 1301.0,
            "Feb": 1507.0,
            "Mar": 897.0,
            "Apr": 576.0,
            "May": 1389.0,
            "Jun": 1449.0,
            "Jul": 1051.0,
            "Aug": 1728.0,
            "Sep": 1125.0,
            "Oct": 1229.0,
            "Nov": 1076.0,
            "Dec": 651.0
        },
        "categories": [
            "SPR",
            "TOY",
            "CLT"
        ]
    },
    {
        "name": "Anne Webb",
        "region": "West",
        "total_sales": 14502.0,
        "monthly_breakdown": {
            "Jan": 742.0,
            "Feb": 1953.0,
            "Mar": 811.0,
            "Apr": 1551.0,
            "May": 1133.0,
            "Jun": 1552.0,
            "Jul": 1309.0,
            "Aug": 1640.0,
            "Sep": 682.0,
            "Oct": 1527.0,
            "Nov": 794.0,
            "Dec": 808.0
        },
        "categories": [
            "CLT",
            "TOY",
            "FUR"
        ]
    },
    {
        "name": "Alicia Santos",
        "region": "South",
        "total_sales": 12891.0,
        "monthly_breakdown": {
            "Jan": 614.0,
            "Feb": 701.0,
            "Mar": 589.0,
            "Apr": 1535.0,
            "May": 1569.0,
            "Jun": 505.0,
            "Jul": 577.0,
            "Aug": 1190.0,
            "Sep": 969.0,
            "Oct": 1500.0,
            "Nov": 1700.0,
            "Dec": 1442.0
        },
        "categories": [
            "AUT",
            "HOM",
            "ELE",
            "CLT",
            "FUR"
        ]
    },
    {
        "name": "Anthony Yates",
        "region": "Central",
        "total_sales": 15375.0,
        "monthly_breakdown": {
            "Jan": 1473.0,
            "Feb": 1297.0,
            "Mar": 1525.0,
            "Apr": 698.0,
            "May": 999.0,
            "Jun": 1892.0,
            "Jul": 583.0,
            "Aug": 1998.0,
            "Sep": 1601.0,
            "Oct": 1056.0,
            "Nov": 845.0,
            "Dec": 1408.0
        },
        "categories": [
            "AUT",
            "SPR",
            "ELE",
            "HOM",
            "FUR"
        ]
    },
    {
        "name": "Richard Mccarthy",
        "region": "South",
        "total_sales": 14226.0,
        "monthly_breakdown": {
            "Jan": 1056.0,
            "Feb": 1473.0,
            "Mar": 1908.0,
            "Apr": 1317.0,
            "May": 1049.0,
            "Jun": 530.0,
            "Jul": 1224.0,
            "Aug": 501.0,
            "Sep": 1627.0,
            "Oct": 1108.0,
            "Nov": 1639.0,
            "Dec": 794.0
        },
        "categories": [
            "CLT",
            "BKS",
            "AUT",
            "SPR",
            "TOY"
        ]
    },
    {
        "name": "Sheila Carter",
        "region": "South",
        "total_sales": 17644.0,
        "monthly_breakdown": {
            "Jan": 1669.0,
            "Feb": 1761.0,
            "Mar": 1439.0,
            "Apr": 1773.0,
            "May": 899.0,
            "Jun": 1649.0,
            "Jul": 1847.0,
            "Aug": 757.0,
            "Sep": 1521.0,
            "Oct": 861.0,
            "Nov": 1724.0,
            "Dec": 1744.0
        },
        "categories": [
            "CLT",
            "TOY"
        ]
    },
    {
        "name": "Donald Sanford",
        "region": "South",
        "total_sales": 14587.0,
        "monthly_breakdown": {
            "Jan": 528.0,
            "Feb": 1745.0,
            "Mar": 1826.0,
            "Apr": 1358.0,
            "May": 1152.0,
            "Jun": 863.0,
            "Jul": 1826.0,
            "Aug": 885.0,
            "Sep": 1316.0,
            "Oct": 586.0,
            "Nov": 1894.0,
            "Dec": 608.0
        },
        "categories": [
            "FUR",
            "BKS",
            "HOM",
            "TOY"
        ]
    },
    {
        "name": "James Wilkerson",
        "region": "South",
        "total_sales": 17686.0,
        "monthly_breakdown": {
            "Jan": 1583.0,
            "Feb": 893.0,
            "Mar": 1558.0,
            "Apr": 1582.0,
            "May": 1981.0,
            "Jun": 1363.0,
            "Jul": 1835.0,
            "Aug": 569.0,
            "Sep": 1406.0,
            "Oct": 1782.0,
            "Nov": 1698.0,
            "Dec": 1436.0
        },
        "categories": [
            "BKS",
            "ELE",
            "FUR"
        ]
    },
    {
        "name": "Allen Ford",
        "region": "South",
        "total_sales": 13616.0,
        "monthly_breakdown": {
            "Jan": 1089.0,
            "Feb": 1227.0,
            "Mar": 1250.0,
            "Apr": 528.0,
            "May": 572.0,
            "Jun": 1764.0,
            "Jul": 1535.0,
            "Aug": 634.0,
            "Sep": 832.0,
            "Oct": 1413.0,
            "Nov": 1881.0,
            "Dec": 891.0
        },
        "categories": [
            "HOM"
        ]
    },
    {
        "name": "Heather Patterson",
        "region": "West",
        "total_sales": 15013.0,
        "monthly_breakdown": {
            "Jan": 1790.0,
            "Feb": 1374.0,
            "Mar": 606.0,
            "Apr": 1580.0,
            "May": 1013.0,
            "Jun": 981.0,
            "Jul": 1008.0,
            "Aug": 1562.0,
            "Sep": 615.0,
            "Oct": 1932.0,
            "Nov": 637.0,
            "Dec": 1915.0
        },
        "categories": [
            "SPR",
            "HOM",
            "CLT",
            "TOY"
        ]
    },
    {
        "name": "Brittany Robles",
        "region": "South",
        "total_sales": 13457.0,
        "monthly_breakdown": {
            "Jan": 1526.0,
            "Feb": 1097.0,
            "Mar": 512.0,
            "Apr": 1817.0,
            "May": 735.0,
            "Jun": 763.0,
            "Jul": 1593.0,
            "Aug": 1084.0,
            "Sep": 808.0,
            "Oct": 1107.0,
            "Nov": 1255.0,
            "Dec": 1160.0
        },
        "categories": [
            "AUT",
            "HOM",
            "BKS",
            "TOY",
            "ELE"
        ]
    },
    {
        "name": "Thomas Brown",
        "region": "East",
        "total_sales": 15522.0,
        "monthly_breakdown": {
            "Jan": 837.0,
            "Feb": 1111.0,
            "Mar": 1729.0,
            "Apr": 1883.0,
            "May": 1465.0,
            "Jun": 613.0,
            "Jul": 560.0,
            "Aug": 1592.0,
            "Sep": 1717.0,
            "Oct": 1940.0,
            "Nov": 1516.0,
            "Dec": 559.0
        },
        "categories": [
            "CLT",
            "TOY",
            "HOM",
            "SPR"
        ]
    },
    {
        "name": "Brian Herman",
        "region": "East",
        "total_sales": 15634.0,
        "monthly_breakdown": {
            "Jan": 1051.0,
            "Feb": 1883.0,
            "Mar": 1301.0,
            "Apr": 1443.0,
            "May": 922.0,
            "Jun": 1192.0,
            "Jul": 1401.0,
            "Aug": 1134.0,
            "Sep": 513.0,
            "Oct": 1859.0,
            "Nov": 1445.0,
            "Dec": 1490.0
        },
        "categories": [
            "CLT",
            "AUT"
        ]
    },
    {
        "name": "Amber Rangel",
        "region": "Central",
        "total_sales": 16523.0,
        "monthly_breakdown": {
            "Jan": 1687.0,
            "Feb": 1768.0,
            "Mar": 1276.0,
            "Apr": 1286.0,
            "May": 1312.0,
            "Jun": 1400.0,
            "Jul": 830.0,
            "Aug": 1894.0,
            "Sep": 829.0,
            "Oct": 1922.0,
            "Nov": 1743.0,
            "Dec": 576.0
        },
        "categories": [
            "AUT",
            "HOM"
        ]
    },
    {
        "name": "Angela Thomas",
        "region": "West",
        "total_sales": 16356.0,
        "monthly_breakdown": {
            "Jan": 1568.0,
            "Feb": 1399.0,
            "Mar": 1721.0,
            "Apr": 1339.0,
            "May": 702.0,
            "Jun": 1968.0,
            "Jul": 1135.0,
            "Aug": 1565.0,
            "Sep": 637.0,
            "Oct": 1110.0,
            "Nov": 1930.0,
            "Dec": 1282.0
        },
        "categories": [
            "ELE"
        ]
    },
    {
        "name": "James Buckley",
        "region": "East",
        "total_sales": 13845.0,
        "monthly_breakdown": {
            "Jan": 745.0,
            "Feb": 1395.0,
            "Mar": 908.0,
            "Apr": 760.0,
            "May": 1322.0,
            "Jun": 1472.0,
            "Jul": 1543.0,
            "Aug": 860.0,
            "Sep": 1086.0,
            "Oct": 1723.0,
            "Nov": 1276.0,
            "Dec": 755.0
        },
        "categories": [
            "FUR",
            "BKS"
        ]
    },
    {
        "name": "James Cole",
        "region": "South",
        "total_sales": 13361.0,
        "monthly_breakdown": {
            "Jan": 1179.0,
            "Feb": 1062.0,
            "Mar": 1095.0,
            "Apr": 1214.0,
            "May": 1105.0,
            "Jun": 1024.0,
            "Jul": 1443.0,
            "Aug": 1466.0,
            "Sep": 981.0,
            "Oct": 791.0,
            "Nov": 571.0,
            "Dec": 1430.0
        },
        "categories": [
            "SPR",
            "TOY"
        ]
    },
    {
        "name": "John Stark",
        "region": "Central",
        "total_sales": 18173.0,
        "monthly_breakdown": {
            "Jan": 1146.0,
            "Feb": 1407.0,
            "Mar": 1799.0,
            "Apr": 1731.0,
            "May": 1839.0,
            "Jun": 1958.0,
            "Jul": 1165.0,
            "Aug": 1265.0,
            "Sep": 1800.0,
            "Oct": 1927.0,
            "Nov": 583.0,
            "Dec": 1553.0
        },
        "categories": [
            "FUR",
            "CLT"
        ]
    },
    {
        "name": "Dr. David Lynch",
        "region": "West",
        "total_sales": 14356.0,
        "monthly_breakdown": {
            "Jan": 1080.0,
            "Feb": 1570.0,
            "Mar": 1504.0,
            "Apr": 508.0,
            "May": 1645.0,
            "Jun": 984.0,
            "Jul": 969.0,
            "Aug": 1842.0,
            "Sep": 977.0,
            "Oct": 1918.0,
            "Nov": 719.0,
            "Dec": 640.0
        },
        "categories": [
            "HOM",
            "TOY",
            "AUT",
            "FUR",
            "BKS"
        ]
    },
    {
        "name": "Ryan Leonard",
        "region": "East",
        "total_sales": 15072.0,
        "monthly_breakdown": {
            "Jan": 587.0,
            "Feb": 1066.0,
            "Mar": 1152.0,
            "Apr": 761.0,
            "May": 1582.0,
            "Jun": 1531.0,
            "Jul": 1910.0,
            "Aug": 913.0,
            "Sep": 1891.0,
            "Oct": 1399.0,
            "Nov": 873.0,
            "Dec": 1407.0
        },
        "categories": [
            "AUT",
            "ELE",
            "CLT",
            "FUR"
        ]
    },
    {
        "name": "Vincent Diaz",
        "region": "West",
        "total_sales": 12374.0,
        "monthly_breakdown": {
            "Jan": 773.0,
            "Feb": 1559.0,
            "Mar": 710.0,
            "Apr": 1706.0,
            "May": 1269.0,
            "Jun": 1236.0,
            "Jul": 1004.0,
            "Aug": 518.0,
            "Sep": 650.0,
            "Oct": 792.0,
            "Nov": 1224.0,
            "Dec": 933.0
        },
        "categories": [
            "AUT"
        ]
    },
    {
        "name": "Samuel Hammond",
        "region": "East",
        "total_sales": 13546.0,
        "monthly_breakdown": {
            "Jan": 664.0,
            "Feb": 533.0,
            "Mar": 1197.0,
            "Apr": 808.0,
            "May": 868.0,
            "Jun": 604.0,
            "Jul": 671.0,
            "Aug": 1764.0,
            "Sep": 1706.0,
            "Oct": 1495.0,
            "Nov": 1517.0,
            "Dec": 1719.0
        },
        "categories": [
            "TOY",
            "HOM",
            "ELE",
            "FUR",
            "BKS"
        ]
    },
    {
        "name": "Douglas Bonilla",
        "region": "North",
        "total_sales": 11148.0,
        "monthly_breakdown": {
            "Jan": 535.0,
            "Feb": 1057.0,
            "Mar": 1695.0,
            "Apr": 1428.0,
            "May": 853.0,
            "Jun": 618.0,
            "Jul": 694.0,
            "Aug": 526.0,
            "Sep": 780.0,
            "Oct": 1036.0,
            "Nov": 602.0,
            "Dec": 1324.0
        },
        "categories": [
            "AUT",
            "FUR",
            "HOM",
            "TOY"
        ]
    },
    {
        "name": "Jonathan Johnson",
        "region": "East",
        "total_sales": 13385.0,
        "monthly_breakdown": {
            "Jan": 1060.0,
            "Feb": 1361.0,
            "Mar": 1571.0,
            "Apr": 1498.0,
            "May": 508.0,
            "Jun": 1873.0,
            "Jul": 1087.0,
            "Aug": 1006.0,
            "Sep": 851.0,
            "Oct": 728.0,
            "Nov": 1123.0,
            "Dec": 719.0
        },
        "categories": [
            "BKS",
            "AUT",
            "HOM"
        ]
    },
    {
        "name": "Holly Sanchez",
        "region": "West",
        "total_sales": 17788.0,
        "monthly_breakdown": {
            "Jan": 888.0,
            "Feb": 1965.0,
            "Mar": 1709.0,
            "Apr": 684.0,
            "May": 1965.0,
            "Jun": 1252.0,
            "Jul": 1335.0,
            "Aug": 1561.0,
            "Sep": 1488.0,
            "Oct": 1141.0,
            "Nov": 1912.0,
            "Dec": 1888.0
        },
        "categories": [
            "AUT",
            "ELE",
            "FUR",
            "HOM",
            "CLT"
        ]
    },
    {
        "name": "Benjamin Ayers",
        "region": "East",
        "total_sales": 15364.0,
        "monthly_breakdown": {
            "Jan": 1816.0,
            "Feb": 1739.0,
            "Mar": 1460.0,
            "Apr": 724.0,
            "May": 1946.0,
            "Jun": 721.0,
            "Jul": 953.0,
            "Aug": 724.0,
            "Sep": 1229.0,
            "Oct": 1641.0,
            "Nov": 993.0,
            "Dec": 1418.0
        },
        "categories": [
            "ELE",
            "TOY"
        ]
    },
    {
        "name": "Susan Morgan",
        "region": "West",
        "total_sales": 16833.0,
        "monthly_breakdown": {
            "Jan": 592.0,
            "Feb": 1589.0,
            "Mar": 1434.0,
            "Apr": 1605.0,
            "May": 1908.0,
            "Jun": 1476.0,
            "Jul": 1127.0,
            "Aug": 1209.0,
            "Sep": 1777.0,
            "Oct": 1362.0,
            "Nov": 906.0,
            "Dec": 1848.0
        },
        "categories": [
            "HOM",
            "SPR",
            "BKS",
            "ELE",
            "CLT"
        ]
    },
    {
        "name": "Cassandra Good",
        "region": "South",
        "total_sales": 14827.0,
        "monthly_breakdown": {
            "Jan": 1326.0,
            "Feb": 879.0,
            "Mar": 558.0,
            "Apr": 1335.0,
            "May": 1961.0,
            "Jun": 951.0,
            "Jul": 1497.0,
            "Aug": 1286.0,
            "Sep": 1048.0,
            "Oct": 1570.0,
            "Nov": 1800.0,
            "Dec": 616.0
        },
        "categories": [
            "HOM",
            "SPR",
            "TOY",
            "AUT",
            "BKS"
        ]
    },
    {
        "name": "Eric Green",
        "region": "North",
        "total_sales": 14925.0,
        "monthly_breakdown": {
            "Jan": 1902.0,
            "Feb": 1831.0,
            "Mar": 839.0,
            "Apr": 848.0,
            "May": 1240.0,
            "Jun": 522.0,
            "Jul": 1381.0,
            "Aug": 1557.0,
            "Sep": 1758.0,
            "Oct": 1442.0,
            "Nov": 861.0,
            "Dec": 744.0
        },
        "categories": [
            "FUR",
            "SPR",
            "AUT",
            "BKS"
        ]
    },
    {
        "name": "Jerry Williams",
        "region": "West",
        "total_sales": 14473.0,
        "monthly_breakdown": {
            "Jan": 1507.0,
            "Feb": 841.0,
            "Mar": 1802.0,
            "Apr": 740.0,
            "May": 1427.0,
            "Jun": 742.0,
            "Jul": 1595.0,
            "Aug": 1485.0,
            "Sep": 1175.0,
            "Oct": 863.0,
            "Nov": 1016.0,
            "Dec": 1280.0
        },
        "categories": [
            "HOM",
            "AUT",
            "FUR",
            "ELE",
            "CLT"
        ]
    },
    {
        "name": "Mr. John Harvey",
        "region": "West",
        "total_sales": 14616.0,
        "monthly_breakdown": {
            "Jan": 917.0,
            "Feb": 1648.0,
            "Mar": 882.0,
            "Apr": 1798.0,
            "May": 883.0,
            "Jun": 674.0,
            "Jul": 1031.0,
            "Aug": 1777.0,
            "Sep": 799.0,
            "Oct": 1757.0,
            "Nov": 1932.0,
            "Dec": 518.0
        },
        "categories": [
            "SPR",
            "BKS",
            "HOM"
        ]
    },
    {
        "name": "Jacqueline Jones",
        "region": "South",
        "total_sales": 14164.0,
        "monthly_breakdown": {
            "Jan": 1838.0,
            "Feb": 1476.0,
            "Mar": 1742.0,
            "Apr": 720.0,
            "May": 518.0,
            "Jun": 624.0,
            "Jul": 1127.0,
            "Aug": 1044.0,
            "Sep": 1488.0,
            "Oct": 793.0,
            "Nov": 1199.0,
            "Dec": 1595.0
        },
        "categories": [
            "FUR",
            "AUT",
            "CLT",
            "ELE"
        ]
    },
    {
        "name": "Robert Walter",
        "region": "West",
        "total_sales": 19156.0,
        "monthly_breakdown": {
            "Jan": 1477.0,
            "Feb": 1818.0,
            "Mar": 1986.0,
            "Apr": 723.0,
            "May": 1616.0,
            "Jun": 1906.0,
            "Jul": 1918.0,
            "Aug": 1184.0,
            "Sep": 1806.0,
            "Oct": 1300.0,
            "Nov": 1574.0,
            "Dec": 1848.0
        },
        "categories": [
            "SPR",
            "TOY",
            "ELE"
        ]
    },
    {
        "name": "Brandy Mann",
        "region": "East",
        "total_sales": 13467.0,
        "monthly_breakdown": {
            "Jan": 578.0,
            "Feb": 1159.0,
            "Mar": 1555.0,
            "Apr": 1987.0,
            "May": 984.0,
            "Jun": 1128.0,
            "Jul": 1568.0,
            "Aug": 1165.0,
            "Sep": 764.0,
            "Oct": 620.0,
            "Nov": 1341.0,
            "Dec": 618.0
        },
        "categories": [
            "TOY",
            "CLT",
            "SPR",
            "FUR"
        ]
    },
    {
        "name": "Katelyn Rogers",
        "region": "South",
        "total_sales": 16462.0,
        "monthly_breakdown": {
            "Jan": 1922.0,
            "Feb": 1729.0,
            "Mar": 1679.0,
            "Apr": 895.0,
            "May": 1975.0,
            "Jun": 1513.0,
            "Jul": 780.0,
            "Aug": 876.0,
            "Sep": 1058.0,
            "Oct": 1694.0,
            "Nov": 925.0,
            "Dec": 1416.0
        },
        "categories": [
            "HOM"
        ]
    },
    {
        "name": "Derek Moore",
        "region": "South",
        "total_sales": 16367.0,
        "monthly_breakdown": {
            "Jan": 1840.0,
            "Feb": 1999.0,
            "Mar": 1288.0,
            "Apr": 968.0,
            "May": 892.0,
            "Jun": 1966.0,
            "Jul": 1088.0,
            "Aug": 1263.0,
            "Sep": 1415.0,
            "Oct": 1237.0,
            "Nov": 822.0,
            "Dec": 1589.0
        },
        "categories": [
            "AUT",
            "FUR",
            "SPR",
            "HOM",
            "BKS"
        ]
    },
    {
        "name": "Catherine Thompson",
        "region": "South",
        "total_sales": 13822.0,
        "monthly_breakdown": {
            "Jan": 966.0,
            "Feb": 1054.0,
            "Mar": 1283.0,
            "Apr": 1256.0,
            "May": 990.0,
            "Jun": 1611.0,
            "Jul": 1189.0,
            "Aug": 538.0,
            "Sep": 1105.0,
            "Oct": 1527.0,
            "Nov": 927.0,
            "Dec": 1376.0
        },
        "categories": [
            "BKS",
            "HOM"
        ]
    },
    {
        "name": "Michael Valenzuela",
        "region": "Central",
        "total_sales": 10817.0,
        "monthly_breakdown": {
            "Jan": 1427.0,
            "Feb": 562.0,
            "Mar": 600.0,
            "Apr": 1477.0,
            "May": 589.0,
            "Jun": 504.0,
            "Jul": 505.0,
            "Aug": 1556.0,
            "Sep": 728.0,
            "Oct": 1423.0,
            "Nov": 897.0,
            "Dec": 549.0
        },
        "categories": [
            "FUR",
            "ELE",
            "BKS",
            "CLT",
            "HOM"
        ]
    },
    {
        "name": "Roger Gonzales",
        "region": "Central",
        "total_sales": 12378.0,
        "monthly_breakdown": {
            "Jan": 1009.0,
            "Feb": 864.0,
            "Mar": 537.0,
            "Apr": 833.0,
            "May": 789.0,
            "Jun": 1041.0,
            "Jul": 557.0,
            "Aug": 1263.0,
            "Sep": 818.0,
            "Oct": 1980.0,
            "Nov": 756.0,
            "Dec": 1931.0
        },
        "categories": [
            "HOM"
        ]
    },
    {
        "name": "Connie Chan",
        "region": "Central",
        "total_sales": 16492.0,
        "monthly_breakdown": {
            "Jan": 614.0,
            "Feb": 1665.0,
            "Mar": 1195.0,
            "Apr": 698.0,
            "May": 1567.0,
            "Jun": 1363.0,
            "Jul": 1905.0,
            "Aug": 1735.0,
            "Sep": 1535.0,
            "Oct": 1692.0,
            "Nov": 1648.0,
            "Dec": 875.0
        },
        "categories": [
            "SPR",
            "BKS",
            "HOM"
        ]
    },
    {
        "name": "James Diaz",
        "region": "South",
        "total_sales": 15721.0,
        "monthly_breakdown": {
            "Jan": 1778.0,
            "Feb": 1917.0,
            "Mar": 1635.0,
            "Apr": 1424.0,
            "May": 757.0,
            "Jun": 1407.0,
            "Jul": 1503.0,
            "Aug": 739.0,
            "Sep": 721.0,
            "Oct": 934.0,
            "Nov": 1011.0,
            "Dec": 1895.0
        },
        "categories": [
            "FUR"
        ]
    },
    {
        "name": "Jennifer Barton",
        "region": "West",
        "total_sales": 15204.0,
        "monthly_breakdown": {
            "Jan": 1843.0,
            "Feb": 1135.0,
            "Mar": 1205.0,
            "Apr": 1273.0,
            "May": 1784.0,
            "Jun": 1286.0,
            "Jul": 976.0,
            "Aug": 564.0,
            "Sep": 1041.0,
            "Oct": 1564.0,
            "Nov": 1565.0,
            "Dec": 968.0
        },
        "categories": [
            "SPR"
        ]
    },
    {
        "name": "Samantha Turner",
        "region": "Central",
        "total_sales": 17040.0,
        "monthly_breakdown": {
            "Jan": 1440.0,
            "Feb": 1195.0,
            "Mar": 1844.0,
            "Apr": 1783.0,
            "May": 1192.0,
            "Jun": 885.0,
            "Jul": 1023.0,
            "Aug": 1522.0,
            "Sep": 1649.0,
            "Oct": 1269.0,
            "Nov": 1555.0,
            "Dec": 1683.0
        },
        "categories": [
            "AUT",
            "CLT"
        ]
    },
    {
        "name": "Todd Thompson",
        "region": "East",
        "total_sales": 13332.0,
        "monthly_breakdown": {
            "Jan": 1615.0,
            "Feb": 720.0,
            "Mar": 684.0,
            "Apr": 1631.0,
            "May": 565.0,
            "Jun": 559.0,
            "Jul": 1558.0,
            "Aug": 836.0,
            "Sep": 1497.0,
            "Oct": 1185.0,
            "Nov": 1678.0,
            "Dec": 804.0
        },
        "categories": [
            "FUR",
            "ELE",
            "CLT",
            "HOM"
        ]
    },
    {
        "name": "Amber Peterson",
        "region": "East",
        "total_sales": 16888.0,
        "monthly_breakdown": {
            "Jan": 686.0,
            "Feb": 1277.0,
            "Mar": 1736.0,
            "Apr": 1413.0,
            "May": 625.0,
            "Jun": 1832.0,
            "Jul": 1375.0,
            "Aug": 1944.0,
            "Sep": 1410.0,
            "Oct": 1301.0,
            "Nov": 1352.0,
            "Dec": 1937.0
        },
        "categories": [
            "HOM",
            "ELE",
            "CLT",
            "BKS"
        ]
    },
    {
        "name": "Brittney Williams",
        "region": "North",
        "total_sales": 16337.0,
        "monthly_breakdown": {
            "Jan": 1724.0,
            "Feb": 1907.0,
            "Mar": 1712.0,
            "Apr": 1463.0,
            "May": 787.0,
            "Jun": 1049.0,
            "Jul": 1153.0,
            "Aug": 743.0,
            "Sep": 1141.0,
            "Oct": 1766.0,
            "Nov": 1468.0,
            "Dec": 1424.0
        },
        "categories": [
            "BKS",
            "AUT"
        ]
    },
    {
        "name": "Kevin Nichols",
        "region": "West",
        "total_sales": 16203.0,
        "monthly_breakdown": {
            "Jan": 1816.0,
            "Feb": 722.0,
            "Mar": 1558.0,
            "Apr": 1691.0,
            "May": 839.0,
            "Jun": 1996.0,
            "Jul": 1223.0,
            "Aug": 920.0,
            "Sep": 858.0,
            "Oct": 1517.0,
            "Nov": 1502.0,
            "Dec": 1561.0
        },
        "categories": [
            "BKS",
            "FUR",
            "HOM"
        ]
    },
    {
        "name": "Taylor Bernard",
        "region": "West",
        "total_sales": 14949.0,
        "monthly_breakdown": {
            "Jan": 1247.0,
            "Feb": 863.0,
            "Mar": 1651.0,
            "Apr": 1190.0,
            "May": 1581.0,
            "Jun": 533.0,
            "Jul": 1540.0,
            "Aug": 1942.0,
            "Sep": 1154.0,
            "Oct": 1662.0,
            "Nov": 865.0,
            "Dec": 721.0
        },
        "categories": [
            "TOY",
            "ELE",
            "FUR",
            "HOM"
        ]
    },
    {
        "name": "Jordan Coffey",
        "region": "West",
        "total_sales": 13515.0,
        "monthly_breakdown": {
            "Jan": 1635.0,
            "Feb": 1448.0,
            "Mar": 1038.0,
            "Apr": 1119.0,
            "May": 1315.0,
            "Jun": 833.0,
            "Jul": 1019.0,
            "Aug": 626.0,
            "Sep": 513.0,
            "Oct": 1111.0,
            "Nov": 1818.0,
            "Dec": 1040.0
        },
        "categories": [
            "TOY"
        ]
    },
    {
        "name": "Ashley Duncan",
        "region": "West",
        "total_sales": 12080.0,
        "monthly_breakdown": {
            "Jan": 660.0,
            "Feb": 1090.0,
            "Mar": 631.0,
            "Apr": 1262.0,
            "May": 828.0,
            "Jun": 892.0,
            "Jul": 838.0,
            "Aug": 1573.0,
            "Sep": 770.0,
            "Oct": 654.0,
            "Nov": 930.0,
            "Dec": 1952.0
        },
        "categories": [
            "BKS",
            "AUT"
        ]
    },
    {
        "name": "Molly Hampton",
        "region": "Central",
        "total_sales": 16619.0,
        "monthly_breakdown": {
            "Jan": 751.0,
            "Feb": 1169.0,
            "Mar": 547.0,
            "Apr": 1849.0,
            "May": 1775.0,
            "Jun": 1745.0,
            "Jul": 1053.0,
            "Aug": 1318.0,
            "Sep": 1802.0,
            "Oct": 750.0,
            "Nov": 1973.0,
            "Dec": 1887.0
        },
        "categories": [
            "HOM",
            "SPR",
            "BKS",
            "ELE"
        ]
    },
    {
        "name": "Madeline Mcdonald DVM",
        "region": "West",
        "total_sales": 17538.0,
        "monthly_breakdown": {
            "Jan": 1951.0,
            "Feb": 1632.0,
            "Mar": 1984.0,
            "Apr": 794.0,
            "May": 1317.0,
            "Jun": 1677.0,
            "Jul": 1483.0,
            "Aug": 720.0,
            "Sep": 1667.0,
            "Oct": 1482.0,
            "Nov": 1104.0,
            "Dec": 1727.0
        },
        "categories": [
            "SPR",
            "TOY",
            "HOM",
            "AUT",
            "BKS"
        ]
    },
    {
        "name": "Jared Burton",
        "region": "North",
        "total_sales": 17359.0,
        "monthly_breakdown": {
            "Jan": 1932.0,
            "Feb": 1026.0,
            "Mar": 1056.0,
            "Apr": 1817.0,
            "May": 1152.0,
            "Jun": 997.0,
            "Jul": 912.0,
            "Aug": 1912.0,
            "Sep": 1882.0,
            "Oct": 1921.0,
            "Nov": 1298.0,
            "Dec": 1454.0
        },
        "categories": [
            "ELE",
            "CLT"
        ]
    },
    {
        "name": "Amber Torres",
        "region": "West",
        "total_sales": 13349.0,
        "monthly_breakdown": {
            "Jan": 659.0,
            "Feb": 882.0,
            "Mar": 1594.0,
            "Apr": 1339.0,
            "May": 1599.0,
            "Jun": 832.0,
            "Jul": 1046.0,
            "Aug": 786.0,
            "Sep": 721.0,
            "Oct": 923.0,
            "Nov": 1354.0,
            "Dec": 1614.0
        },
        "categories": [
            "TOY",
            "AUT",
            "CLT",
            "BKS"
        ]
    },
    {
        "name": "Larry Gomez",
        "region": "North",
        "total_sales": 14288.0,
        "monthly_breakdown": {
            "Jan": 1838.0,
            "Feb": 1980.0,
            "Mar": 764.0,
            "Apr": 1225.0,
            "May": 1875.0,
            "Jun": 558.0,
            "Jul": 1658.0,
            "Aug": 804.0,
            "Sep": 820.0,
            "Oct": 1202.0,
            "Nov": 932.0,
            "Dec": 632.0
        },
        "categories": [
            "CLT",
            "HOM",
            "AUT"
        ]
    },
    {
        "name": "Alex Cole",
        "region": "Central",
        "total_sales": 14022.0,
        "monthly_breakdown": {
            "Jan": 989.0,
            "Feb": 970.0,
            "Mar": 1070.0,
            "Apr": 720.0,
            "May": 1721.0,
            "Jun": 812.0,
            "Jul": 1361.0,
            "Aug": 1531.0,
            "Sep": 1926.0,
            "Oct": 1219.0,
            "Nov": 1089.0,
            "Dec": 614.0
        },
        "categories": [
            "CLT"
        ]
    },
    {
        "name": "Danielle Myers",
        "region": "West",
        "total_sales": 12460.0,
        "monthly_breakdown": {
            "Jan": 657.0,
            "Feb": 1506.0,
            "Mar": 881.0,
            "Apr": 1074.0,
            "May": 748.0,
            "Jun": 1642.0,
            "Jul": 639.0,
            "Aug": 1871.0,
            "Sep": 1507.0,
            "Oct": 573.0,
            "Nov": 560.0,
            "Dec": 802.0
        },
        "categories": [
            "CLT",
            "BKS",
            "ELE",
            "SPR"
        ]
    },
    {
        "name": "Amy Dunn",
        "region": "East",
        "total_sales": 15488.0,
        "monthly_breakdown": {
            "Jan": 527.0,
            "Feb": 1540.0,
            "Mar": 1699.0,
            "Apr": 866.0,
            "May": 1135.0,
            "Jun": 1032.0,
            "Jul": 1527.0,
            "Aug": 1933.0,
            "Sep": 1914.0,
            "Oct": 1917.0,
            "Nov": 792.0,
            "Dec": 606.0
        },
        "categories": [
            "ELE"
        ]
    },
    {
        "name": "Shawn Adams",
        "region": "Central",
        "total_sales": 16232.0,
        "monthly_breakdown": {
            "Jan": 882.0,
            "Feb": 1502.0,
            "Mar": 1954.0,
            "Apr": 1078.0,
            "May": 1667.0,
            "Jun": 1865.0,
            "Jul": 1478.0,
            "Aug": 685.0,
            "Sep": 1397.0,
            "Oct": 1782.0,
            "Nov": 856.0,
            "Dec": 1086.0
        },
        "categories": [
            "TOY",
            "BKS",
            "AUT",
            "CLT",
            "ELE"
        ]
    },
    {
        "name": "Joseph Weber",
        "region": "East",
        "total_sales": 13667.0,
        "monthly_breakdown": {
            "Jan": 1305.0,
            "Feb": 1482.0,
            "Mar": 526.0,
            "Apr": 1618.0,
            "May": 1144.0,
            "Jun": 671.0,
            "Jul": 547.0,
            "Aug": 947.0,
            "Sep": 1941.0,
            "Oct": 796.0,
            "Nov": 941.0,
            "Dec": 1749.0
        },
        "categories": [
            "HOM",
            "ELE",
            "SPR",
            "AUT",
            "CLT"
        ]
    },
    {
        "name": "Maria Foster",
        "region": "North",
        "total_sales": 15649.0,
        "monthly_breakdown": {
            "Jan": 1409.0,
            "Feb": 1187.0,
            "Mar": 1014.0,
            "Apr": 877.0,
            "May": 569.0,
            "Jun": 694.0,
            "Jul": 1384.0,
            "Aug": 1940.0,
            "Sep": 1666.0,
            "Oct": 1792.0,
            "Nov": 1421.0,
            "Dec": 1696.0
        },
        "categories": [
            "TOY"
        ]
    },
    {
        "name": "David Walker",
        "region": "West",
        "total_sales": 14573.0,
        "monthly_breakdown": {
            "Jan": 1300.0,
            "Feb": 1004.0,
            "Mar": 1878.0,
            "Apr": 587.0,
            "May": 733.0,
            "Jun": 998.0,
            "Jul": 828.0,
            "Aug": 1021.0,
            "Sep": 1460.0,
            "Oct": 1663.0,
            "Nov": 1327.0,
            "Dec": 1774.0
        },
        "categories": [
            "ELE",
            "BKS"
        ]
    },
    {
        "name": "Gerald Peterson",
        "region": "East",
        "total_sales": 13827.0,
        "monthly_breakdown": {
            "Jan": 1489.0,
            "Feb": 515.0,
            "Mar": 1230.0,
            "Apr": 804.0,
            "May": 525.0,
            "Jun": 1895.0,
            "Jul": 925.0,
            "Aug": 1358.0,
            "Sep": 1434.0,
            "Oct": 1406.0,
            "Nov": 1684.0,
            "Dec": 562.0
        },
        "categories": [
            "AUT",
            "ELE",
            "CLT"
        ]
    },
    {
        "name": "Eric Hill PhD",
        "region": "East",
        "total_sales": 16062.0,
        "monthly_breakdown": {
            "Jan": 1762.0,
            "Feb": 1615.0,
            "Mar": 585.0,
            "Apr": 1898.0,
            "May": 791.0,
            "Jun": 874.0,
            "Jul": 1940.0,
            "Aug": 852.0,
            "Sep": 506.0,
            "Oct": 1835.0,
            "Nov": 1646.0,
            "Dec": 1758.0
        },
        "categories": [
            "CLT",
            "TOY",
            "BKS",
            "FUR",
            "ELE"
        ]
    },
    {
        "name": "Rachael Moyer",
        "region": "North",
        "total_sales": 15650.0,
        "monthly_breakdown": {
            "Jan": 1963.0,
            "Feb": 748.0,
            "Mar": 1545.0,
            "Apr": 1892.0,
            "May": 1098.0,
            "Jun": 620.0,
            "Jul": 702.0,
            "Aug": 1487.0,
            "Sep": 1205.0,
            "Oct": 1673.0,
            "Nov": 1782.0,
            "Dec": 935.0
        },
        "categories": [
            "AUT"
        ]
    },
    {
        "name": "Jon Jones",
        "region": "East",
        "total_sales": 14150.0,
        "monthly_breakdown": {
            "Jan": 742.0,
            "Feb": 857.0,
            "Mar": 1736.0,
            "Apr": 1258.0,
            "May": 829.0,
            "Jun": 1051.0,
            "Jul": 663.0,
            "Aug": 514.0,
            "Sep": 997.0,
            "Oct": 1987.0,
            "Nov": 1744.0,
            "Dec": 1772.0
        },
        "categories": [
            "AUT",
            "CLT"
        ]
    },
    {
        "name": "Craig Ward",
        "region": "South",
        "total_sales": 16278.0,
        "monthly_breakdown": {
            "Jan": 758.0,
            "Feb": 505.0,
            "Mar": 1983.0,
            "Apr": 877.0,
            "May": 1950.0,
            "Jun": 1366.0,
            "Jul": 1433.0,
            "Aug": 1823.0,
            "Sep": 1282.0,
            "Oct": 939.0,
            "Nov": 1662.0,
            "Dec": 1700.0
        },
        "categories": [
            "AUT",
            "SPR",
            "CLT"
        ]
    },
    {
        "name": "Allison Andrade",
        "region": "South",
        "total_sales": 17984.0,
        "monthly_breakdown": {
            "Jan": 1930.0,
            "Feb": 1243.0,
            "Mar": 1247.0,
            "Apr": 1902.0,
            "May": 1617.0,
            "Jun": 1559.0,
            "Jul": 742.0,
            "Aug": 1840.0,
            "Sep": 1837.0,
            "Oct": 1551.0,
            "Nov": 1271.0,
            "Dec": 1245.0
        },
        "categories": [
            "AUT"
        ]
    },
    {
        "name": "Chelsea Braun",
        "region": "East",
        "total_sales": 13590.0,
        "monthly_breakdown": {
            "Jan": 1286.0,
            "Feb": 585.0,
            "Mar": 1501.0,
            "Apr": 1907.0,
            "May": 841.0,
            "Jun": 1236.0,
            "Jul": 1520.0,
            "Aug": 646.0,
            "Sep": 750.0,
            "Oct": 1400.0,
            "Nov": 723.0,
            "Dec": 1195.0
        },
        "categories": [
            "AUT",
            "TOY",
            "BKS"
        ]
    },
    {
        "name": "Kevin Gutierrez",
        "region": "East",
        "total_sales": 14068.0,
        "monthly_breakdown": {
            "Jan": 1363.0,
            "Feb": 876.0,
            "Mar": 776.0,
            "Apr": 1704.0,
            "May": 1367.0,
            "Jun": 1523.0,
            "Jul": 1474.0,
            "Aug": 744.0,
            "Sep": 1350.0,
            "Oct": 784.0,
            "Nov": 1213.0,
            "Dec": 894.0
        },
        "categories": [
            "TOY"
        ]
    },
    {
        "name": "Stacey Hutchinson",
        "region": "South",
        "total_sales": 17017.0,
        "monthly_breakdown": {
            "Jan": 1798.0,
            "Feb": 1886.0,
            "Mar": 1069.0,
            "Apr": 1225.0,
            "May": 1900.0,
            "Jun": 1654.0,
            "Jul": 1575.0,
            "Aug": 1151.0,
            "Sep": 1181.0,
            "Oct": 597.0,
            "Nov": 1396.0,
            "Dec": 1585.0
        },
        "categories": [
            "AUT",
            "TOY"
        ]
    },
    {
        "name": "George Alvarez",
        "region": "South",
        "total_sales": 15598.0,
        "monthly_breakdown": {
            "Jan": 1073.0,
            "Feb": 1473.0,
            "Mar": 723.0,
            "Apr": 1691.0,
            "May": 1529.0,
            "Jun": 970.0,
            "Jul": 1919.0,
            "Aug": 1314.0,
            "Sep": 1190.0,
            "Oct": 1609.0,
            "Nov": 1302.0,
            "Dec": 805.0
        },
        "categories": [
            "SPR",
            "HOM",
            "AUT"
        ]
    },
    {
        "name": "Jennifer Moore",
        "region": "Central",
        "total_sales": 16481.0,
        "monthly_breakdown": {
            "Jan": 1593.0,
            "Feb": 1073.0,
            "Mar": 607.0,
            "Apr": 1350.0,
            "May": 1806.0,
            "Jun": 1614.0,
            "Jul": 1524.0,
            "Aug": 1355.0,
            "Sep": 1741.0,
            "Oct": 1428.0,
            "Nov": 1075.0,
            "Dec": 1315.0
        },
        "categories": [
            "TOY",
            "HOM",
            "BKS",
            "SPR"
        ]
    },
    {
        "name": "Cathy Boyd",
        "region": "East",
        "total_sales": 15007.0,
        "monthly_breakdown": {
            "Jan": 678.0,
            "Feb": 644.0,
            "Mar": 1393.0,
            "Apr": 1855.0,
            "May": 1068.0,
            "Jun": 1122.0,
            "Jul": 1738.0,
            "Aug": 563.0,
            "Sep": 635.0,
            "Oct": 1553.0,
            "Nov": 1778.0,
            "Dec": 1980.0
        },
        "categories": [
            "FUR"
        ]
    },
    {
        "name": "Margaret White",
        "region": "East",
        "total_sales": 15374.0,
        "monthly_breakdown": {
            "Jan": 1561.0,
            "Feb": 1016.0,
            "Mar": 1781.0,
            "Apr": 1789.0,
            "May": 986.0,
            "Jun": 1052.0,
            "Jul": 694.0,
            "Aug": 1065.0,
            "Sep": 727.0,
            "Oct": 944.0,
            "Nov": 1769.0,
            "Dec": 1990.0
        },
        "categories": [
            "ELE",
            "HOM",
            "AUT",
            "CLT"
        ]
    },
    {
        "name": "Corey Mathews",
        "region": "East",
        "total_sales": 14758.0,
        "monthly_breakdown": {
            "Jan": 796.0,
            "Feb": 1220.0,
            "Mar": 1506.0,
            "Apr": 1110.0,
            "May": 1446.0,
            "Jun": 1533.0,
            "Jul": 1688.0,
            "Aug": 1276.0,
            "Sep": 994.0,
            "Oct": 899.0,
            "Nov": 1444.0,
            "Dec": 846.0
        },
        "categories": [
            "HOM"
        ]
    },
    {
        "name": "Elizabeth Smith",
        "region": "North",
        "total_sales": 13710.0,
        "monthly_breakdown": {
            "Jan": 1249.0,
            "Feb": 1346.0,
            "Mar": 1393.0,
            "Apr": 813.0,
            "May": 846.0,
            "Jun": 1251.0,
            "Jul": 930.0,
            "Aug": 1416.0,
            "Sep": 876.0,
            "Oct": 1671.0,
            "Nov": 983.0,
            "Dec": 936.0
        },
        "categories": [
            "BKS",
            "TOY"
        ]
    },
    {
        "name": "Gina Woodward",
        "region": "West",
        "total_sales": 15261.0,
        "monthly_breakdown": {
            "Jan": 582.0,
            "Feb": 1336.0,
            "Mar": 1060.0,
            "Apr": 1203.0,
            "May": 1431.0,
            "Jun": 1482.0,
            "Jul": 1597.0,
            "Aug": 1509.0,
            "Sep": 714.0,
            "Oct": 1382.0,
            "Nov": 994.0,
            "Dec": 1971.0
        },
        "categories": [
            "CLT",
            "SPR",
            "BKS"
        ]
    },
    {
        "name": "Alicia Martinez",
        "region": "South",
        "total_sales": 16347.0,
        "monthly_breakdown": {
            "Jan": 1238.0,
            "Feb": 955.0,
            "Mar": 2000.0,
            "Apr": 1965.0,
            "May": 1797.0,
            "Jun": 1097.0,
            "Jul": 1548.0,
            "Aug": 1149.0,
            "Sep": 1802.0,
            "Oct": 996.0,
            "Nov": 669.0,
            "Dec": 1131.0
        },
        "categories": [
            "TOY",
            "HOM",
            "ELE"
        ]
    },
    {
        "name": "Bryan Roberts MD",
        "region": "South",
        "total_sales": 16076.0,
        "monthly_breakdown": {
            "Jan": 1910.0,
            "Feb": 1332.0,
            "Mar": 927.0,
            "Apr": 1063.0,
            "May": 1115.0,
            "Jun": 1525.0,
            "Jul": 1067.0,
            "Aug": 1484.0,
            "Sep": 1876.0,
            "Oct": 1556.0,
            "Nov": 1066.0,
            "Dec": 1155.0
        },
        "categories": [
            "AUT",
            "TOY",
            "SPR",
            "BKS",
            "CLT"
        ]
    },
    {
        "name": "Heather Wilcox",
        "region": "Central",
        "total_sales": 15738.0,
        "monthly_breakdown": {
            "Jan": 978.0,
            "Feb": 1148.0,
            "Mar": 965.0,
            "Apr": 1912.0,
            "May": 1458.0,
            "Jun": 1475.0,
            "Jul": 1147.0,
            "Aug": 1460.0,
            "Sep": 1941.0,
            "Oct": 525.0,
            "Nov": 831.0,
            "Dec": 1898.0
        },
        "categories": [
            "FUR",
            "SPR"
        ]
    },
    {
        "name": "Ivan Ferguson",
        "region": "Central",
        "total_sales": 12644.0,
        "monthly_breakdown": {
            "Jan": 518.0,
            "Feb": 1426.0,
            "Mar": 1622.0,
            "Apr": 926.0,
            "May": 1204.0,
            "Jun": 756.0,
            "Jul": 1420.0,
            "Aug": 950.0,
            "Sep": 753.0,
            "Oct": 1614.0,
            "Nov": 509.0,
            "Dec": 946.0
        },
        "categories": [
            "FUR",
            "HOM",
            "ELE"
        ]
    },
    {
        "name": "Joshua Wallace",
        "region": "Central",
        "total_sales": 16211.0,
        "monthly_breakdown": {
            "Jan": 1914.0,
            "Feb": 1048.0,
            "Mar": 1095.0,
            "Apr": 1743.0,
            "May": 1665.0,
            "Jun": 1284.0,
            "Jul": 1851.0,
            "Aug": 1576.0,
            "Sep": 1177.0,
            "Oct": 938.0,
            "Nov": 694.0,
            "Dec": 1226.0
        },
        "categories": [
            "BKS"
        ]
    },
    {
        "name": "Jennifer Thomas",
        "region": "West",
        "total_sales": 14849.0,
        "monthly_breakdown": {
            "Jan": 942.0,
            "Feb": 1336.0,
            "Mar": 882.0,
            "Apr": 877.0,
            "May": 1350.0,
            "Jun": 1471.0,
            "Jul": 1651.0,
            "Aug": 1818.0,
            "Sep": 1411.0,
            "Oct": 1580.0,
            "Nov": 733.0,
            "Dec": 798.0
        },
        "categories": [
            "CLT",
            "SPR",
            "ELE"
        ]
    },
    {
        "name": "Brian Cardenas",
        "region": "West",
        "total_sales": 14865.0,
        "monthly_breakdown": {
            "Jan": 1584.0,
            "Feb": 1770.0,
            "Mar": 623.0,
            "Apr": 1196.0,
            "May": 524.0,
            "Jun": 1835.0,
            "Jul": 841.0,
            "Aug": 1741.0,
            "Sep": 979.0,
            "Oct": 1251.0,
            "Nov": 1824.0,
            "Dec": 697.0
        },
        "categories": [
            "AUT",
            "HOM"
        ]
    },
    {
        "name": "Dylan Haynes",
        "region": "Central",
        "total_sales": 16339.0,
        "monthly_breakdown": {
            "Jan": 612.0,
            "Feb": 1173.0,
            "Mar": 1325.0,
            "Apr": 1757.0,
            "May": 1809.0,
            "Jun": 1970.0,
            "Jul": 1832.0,
            "Aug": 619.0,
            "Sep": 1539.0,
            "Oct": 1226.0,
            "Nov": 660.0,
            "Dec": 1817.0
        },
        "categories": [
            "BKS",
            "FUR",
            "TOY"
        ]
    },
    {
        "name": "James Wiggins",
        "region": "North",
        "total_sales": 14798.0,
        "monthly_breakdown": {
            "Jan": 1805.0,
            "Feb": 1211.0,
            "Mar": 1295.0,
            "Apr": 1520.0,
            "May": 1043.0,
            "Jun": 1067.0,
            "Jul": 535.0,
            "Aug": 1071.0,
            "Sep": 805.0,
            "Oct": 864.0,
            "Nov": 1718.0,
            "Dec": 1864.0
        },
        "categories": [
            "HOM",
            "TOY"
        ]
    },
    {
        "name": "Steven Hart",
        "region": "North",
        "total_sales": 17824.0,
        "monthly_breakdown": {
            "Jan": 1072.0,
            "Feb": 697.0,
            "Mar": 1930.0,
            "Apr": 1838.0,
            "May": 1873.0,
            "Jun": 1688.0,
            "Jul": 863.0,
            "Aug": 1674.0,
            "Sep": 1952.0,
            "Oct": 1841.0,
            "Nov": 1773.0,
            "Dec": 623.0
        },
        "categories": [
            "FUR",
            "CLT",
            "AUT",
            "HOM",
            "ELE"
        ]
    },
    {
        "name": "Amy Martin",
        "region": "South",
        "total_sales": 16732.0,
        "monthly_breakdown": {
            "Jan": 1451.0,
            "Feb": 1868.0,
            "Mar": 1158.0,
            "Apr": 738.0,
            "May": 805.0,
            "Jun": 1761.0,
            "Jul": 1584.0,
            "Aug": 1424.0,
            "Sep": 1774.0,
            "Oct": 910.0,
            "Nov": 1360.0,
            "Dec": 1899.0
        },
        "categories": [
            "ELE"
        ]
    },
    {
        "name": "Nicholas Sims",
        "region": "South",
        "total_sales": 14521.0,
        "monthly_breakdown": {
            "Jan": 1886.0,
            "Feb": 1082.0,
            "Mar": 1623.0,
            "Apr": 702.0,
            "May": 1204.0,
            "Jun": 732.0,
            "Jul": 1158.0,
            "Aug": 1828.0,
            "Sep": 1103.0,
            "Oct": 761.0,
            "Nov": 1896.0,
            "Dec": 546.0
        },
        "categories": [
            "ELE",
            "AUT",
            "CLT",
            "SPR",
            "HOM"
        ]
    },
    {
        "name": "David Kerr",
        "region": "West",
        "total_sales": 12980.0,
        "monthly_breakdown": {
            "Jan": 949.0,
            "Feb": 571.0,
            "Mar": 1903.0,
            "Apr": 883.0,
            "May": 675.0,
            "Jun": 847.0,
            "Jul": 705.0,
            "Aug": 1798.0,
            "Sep": 1166.0,
            "Oct": 558.0,
            "Nov": 1764.0,
            "Dec": 1161.0
        },
        "categories": [
            "BKS",
            "SPR",
            "FUR",
            "HOM"
        ]
    },
    {
        "name": "Julia Shaw",
        "region": "North",
        "total_sales": 14514.0,
        "monthly_breakdown": {
            "Jan": 973.0,
            "Feb": 1822.0,
            "Mar": 653.0,
            "Apr": 1049.0,
            "May": 1046.0,
            "Jun": 1395.0,
            "Jul": 640.0,
            "Aug": 878.0,
            "Sep": 1422.0,
            "Oct": 1971.0,
            "Nov": 1770.0,
            "Dec": 895.0
        },
        "categories": [
            "FUR",
            "HOM",
            "BKS"
        ]
    },
    {
        "name": "Bailey Combs",
        "region": "East",
        "total_sales": 14101.0,
        "monthly_breakdown": {
            "Jan": 974.0,
            "Feb": 880.0,
            "Mar": 527.0,
            "Apr": 979.0,
            "May": 1506.0,
            "Jun": 783.0,
            "Jul": 1293.0,
            "Aug": 1707.0,
            "Sep": 524.0,
            "Oct": 1848.0,
            "Nov": 1814.0,
            "Dec": 1266.0
        },
        "categories": [
            "FUR",
            "AUT",
            "TOY",
            "SPR",
            "HOM"
        ]
    },
    {
        "name": "Joshua Baird",
        "region": "Central",
        "total_sales": 14283.0,
        "monthly_breakdown": {
            "Jan": 671.0,
            "Feb": 1221.0,
            "Mar": 1723.0,
            "Apr": 908.0,
            "May": 1407.0,
            "Jun": 1784.0,
            "Jul": 1444.0,
            "Aug": 537.0,
            "Sep": 767.0,
            "Oct": 1486.0,
            "Nov": 1553.0,
            "Dec": 782.0
        },
        "categories": [
            "CLT",
            "SPR",
            "HOM",
            "AUT"
        ]
    },
    {
        "name": "Cody Irwin",
        "region": "East",
        "total_sales": 13988.0,
        "monthly_breakdown": {
            "Jan": 1022.0,
            "Feb": 1470.0,
            "Mar": 655.0,
            "Apr": 1616.0,
            "May": 1680.0,
            "Jun": 973.0,
            "Jul": 884.0,
            "Aug": 1396.0,
            "Sep": 831.0,
            "Oct": 1025.0,
            "Nov": 1250.0,
            "Dec": 1186.0
        },
        "categories": [
            "TOY",
            "FUR",
            "ELE",
            "CLT"
        ]
    },
    {
        "name": "Steven Ramirez",
        "region": "South",
        "total_sales": 16002.0,
        "monthly_breakdown": {
            "Jan": 1195.0,
            "Feb": 1388.0,
            "Mar": 580.0,
            "Apr": 1552.0,
            "May": 1249.0,
            "Jun": 1702.0,
            "Jul": 537.0,
            "Aug": 1927.0,
            "Sep": 1580.0,
            "Oct": 1173.0,
            "Nov": 1976.0,
            "Dec": 1143.0
        },
        "categories": [
            "BKS"
        ]
    },
    {
        "name": "Jessica James",
        "region": "Central",
        "total_sales": 14779.0,
        "monthly_breakdown": {
            "Jan": 715.0,
            "Feb": 1740.0,
            "Mar": 1897.0,
            "Apr": 857.0,
            "May": 927.0,
            "Jun": 1893.0,
            "Jul": 799.0,
            "Aug": 846.0,
            "Sep": 998.0,
            "Oct": 1547.0,
            "Nov": 1061.0,
            "Dec": 1499.0
        },
        "categories": [
            "ELE"
        ]
    },
    {
        "name": "Alexander Gonzalez",
        "region": "Central",
        "total_sales": 14404.0,
        "monthly_breakdown": {
            "Jan": 899.0,
            "Feb": 1999.0,
            "Mar": 872.0,
            "Apr": 1096.0,
            "May": 1288.0,
            "Jun": 549.0,
            "Jul": 1244.0,
            "Aug": 1222.0,
            "Sep": 1135.0,
            "Oct": 1169.0,
            "Nov": 1656.0,
            "Dec": 1275.0
        },
        "categories": [
            "ELE",
            "SPR",
            "CLT",
            "FUR"
        ]
    },
    {
        "name": "Caitlin Burns",
        "region": "East",
        "total_sales": 14745.0,
        "monthly_breakdown": {
            "Jan": 1979.0,
            "Feb": 664.0,
            "Mar": 1170.0,
            "Apr": 1059.0,
            "May": 846.0,
            "Jun": 1665.0,
            "Jul": 1943.0,
            "Aug": 1142.0,
            "Sep": 557.0,
            "Oct": 1033.0,
            "Nov": 933.0,
            "Dec": 1754.0
        },
        "categories": [
            "TOY",
            "FUR",
            "SPR"
        ]
    },
    {
        "name": "Joshua Taylor",
        "region": "South",
        "total_sales": 16915.0,
        "monthly_breakdown": {
            "Jan": 1203.0,
            "Feb": 1336.0,
            "Mar": 1794.0,
            "Apr": 632.0,
            "May": 1423.0,
            "Jun": 1932.0,
            "Jul": 1837.0,
            "Aug": 1588.0,
            "Sep": 1925.0,
            "Oct": 671.0,
            "Nov": 1161.0,
            "Dec": 1413.0
        },
        "categories": [
            "TOY",
            "ELE",
            "FUR",
            "AUT"
        ]
    },
    {
        "name": "Drew Thompson",
        "region": "East",
        "total_sales": 13303.0,
        "monthly_breakdown": {
            "Jan": 1203.0,
            "Feb": 1300.0,
            "Mar": 518.0,
            "Apr": 1050.0,
            "May": 1113.0,
            "Jun": 1818.0,
            "Jul": 1009.0,
            "Aug": 1524.0,
            "Sep": 1034.0,
            "Oct": 1099.0,
            "Nov": 569.0,
            "Dec": 1066.0
        },
        "categories": [
            "HOM",
            "ELE"
        ]
    },
    {
        "name": "Jesse Thomas",
        "region": "South",
        "total_sales": 14522.0,
        "monthly_breakdown": {
            "Jan": 582.0,
            "Feb": 1426.0,
            "Mar": 1656.0,
            "Apr": 1405.0,
            "May": 1036.0,
            "Jun": 1409.0,
            "Jul": 787.0,
            "Aug": 1517.0,
            "Sep": 540.0,
            "Oct": 1568.0,
            "Nov": 1221.0,
            "Dec": 1375.0
        },
        "categories": [
            "SPR"
        ]
    },
    {
        "name": "Brittney Hill",
        "region": "East",
        "total_sales": 12263.0,
        "monthly_breakdown": {
            "Jan": 643.0,
            "Feb": 690.0,
            "Mar": 1832.0,
            "Apr": 538.0,
            "May": 817.0,
            "Jun": 858.0,
            "Jul": 622.0,
            "Aug": 718.0,
            "Sep": 1482.0,
            "Oct": 1385.0,
            "Nov": 847.0,
            "Dec": 1831.0
        },
        "categories": [
            "HOM",
            "BKS",
            "CLT"
        ]
    },
    {
        "name": "Michele Turner",
        "region": "East",
        "total_sales": 16429.0,
        "monthly_breakdown": {
            "Jan": 1468.0,
            "Feb": 1702.0,
            "Mar": 1848.0,
            "Apr": 1030.0,
            "May": 795.0,
            "Jun": 1886.0,
            "Jul": 916.0,
            "Aug": 952.0,
            "Sep": 1668.0,
            "Oct": 1882.0,
            "Nov": 1028.0,
            "Dec": 1254.0
        },
        "categories": [
            "CLT",
            "BKS",
            "ELE",
            "TOY"
        ]
    },
    {
        "name": "Christopher Johnson",
        "region": "West",
        "total_sales": 14699.0,
        "monthly_breakdown": {
            "Jan": 1631.0,
            "Feb": 716.0,
            "Mar": 1637.0,
            "Apr": 994.0,
            "May": 936.0,
            "Jun": 932.0,
            "Jul": 1031.0,
            "Aug": 1199.0,
            "Sep": 1767.0,
            "Oct": 1793.0,
            "Nov": 749.0,
            "Dec": 1314.0
        },
        "categories": [
            "CLT",
            "AUT",
            "HOM"
        ]
    },
    {
        "name": "Barry Miller",
        "region": "West",
        "total_sales": 14580.0,
        "monthly_breakdown": {
            "Jan": 1103.0,
            "Feb": 1785.0,
            "Mar": 1399.0,
            "Apr": 1172.0,
            "May": 1513.0,
            "Jun": 1486.0,
            "Jul": 1340.0,
            "Aug": 740.0,
            "Sep": 939.0,
            "Oct": 505.0,
            "Nov": 793.0,
            "Dec": 1805.0
        },
        "categories": [
            "CLT",
            "HOM",
            "ELE",
            "TOY"
        ]
    },
    {
        "name": "Christopher Hughes",
        "region": "South",
        "total_sales": 13833.0,
        "monthly_breakdown": {
            "Jan": 598.0,
            "Feb": 653.0,
            "Mar": 1969.0,
            "Apr": 843.0,
            "May": 1015.0,
            "Jun": 1027.0,
            "Jul": 608.0,
            "Aug": 1259.0,
            "Sep": 1674.0,
            "Oct": 1460.0,
            "Nov": 1143.0,
            "Dec": 1584.0
        },
        "categories": [
            "HOM",
            "SPR",
            "BKS"
        ]
    },
    {
        "name": "Robert Thomas",
        "region": "South",
        "total_sales": 14246.0,
        "monthly_breakdown": {
            "Jan": 1070.0,
            "Feb": 1231.0,
            "Mar": 1678.0,
            "Apr": 1271.0,
            "May": 1150.0,
            "Jun": 570.0,
            "Jul": 903.0,
            "Aug": 1010.0,
            "Sep": 750.0,
            "Oct": 1116.0,
            "Nov": 1933.0,
            "Dec": 1564.0
        },
        "categories": [
            "AUT"
        ]
    },
    {
        "name": "John Miller",
        "region": "South",
        "total_sales": 17176.0,
        "monthly_breakdown": {
            "Jan": 1157.0,
            "Feb": 1020.0,
            "Mar": 726.0,
            "Apr": 1244.0,
            "May": 1944.0,
            "Jun": 1967.0,
            "Jul": 1918.0,
            "Aug": 1484.0,
            "Sep": 1744.0,
            "Oct": 1538.0,
            "Nov": 622.0,
            "Dec": 1812.0
        },
        "categories": [
            "ELE",
            "TOY"
        ]
    },
    {
        "name": "William Gordon",
        "region": "West",
        "total_sales": 13788.0,
        "monthly_breakdown": {
            "Jan": 1492.0,
            "Feb": 925.0,
            "Mar": 1399.0,
            "Apr": 746.0,
            "May": 1462.0,
            "Jun": 710.0,
            "Jul": 720.0,
            "Aug": 927.0,
            "Sep": 1366.0,
            "Oct": 1295.0,
            "Nov": 1160.0,
            "Dec": 1586.0
        },
        "categories": [
            "SPR",
            "TOY",
            "CLT",
            "HOM",
            "AUT"
        ]
    },
    {
        "name": "Patricia Mccormick",
        "region": "South",
        "total_sales": 16239.0,
        "monthly_breakdown": {
            "Jan": 1738.0,
            "Feb": 1258.0,
            "Mar": 1296.0,
            "Apr": 1292.0,
            "May": 1362.0,
            "Jun": 1735.0,
            "Jul": 1383.0,
            "Aug": 994.0,
            "Sep": 966.0,
            "Oct": 866.0,
            "Nov": 1419.0,
            "Dec": 1930.0
        },
        "categories": [
            "FUR",
            "HOM",
            "CLT",
            "SPR"
        ]
    },
    {
        "name": "Robin Davis",
        "region": "East",
        "total_sales": 16864.0,
        "monthly_breakdown": {
            "Jan": 1079.0,
            "Feb": 1573.0,
            "Mar": 1707.0,
            "Apr": 1649.0,
            "May": 1481.0,
            "Jun": 1448.0,
            "Jul": 1850.0,
            "Aug": 1832.0,
            "Sep": 1373.0,
            "Oct": 532.0,
            "Nov": 1676.0,
            "Dec": 664.0
        },
        "categories": [
            "AUT"
        ]
    },
    {
        "name": "Sarah Alvarado",
        "region": "North",
        "total_sales": 16290.0,
        "monthly_breakdown": {
            "Jan": 1690.0,
            "Feb": 684.0,
            "Mar": 1938.0,
            "Apr": 639.0,
            "May": 1968.0,
            "Jun": 968.0,
            "Jul": 794.0,
            "Aug": 1659.0,
            "Sep": 1363.0,
            "Oct": 1345.0,
            "Nov": 1702.0,
            "Dec": 1540.0
        },
        "categories": [
            "BKS",
            "HOM",
            "AUT",
            "ELE",
            "FUR"
        ]
    },
    {
        "name": "Michael Martin",
        "region": "West",
        "total_sales": 14530.0,
        "monthly_breakdown": {
            "Jan": 730.0,
            "Feb": 1844.0,
            "Mar": 1045.0,
            "Apr": 592.0,
            "May": 831.0,
            "Jun": 946.0,
            "Jul": 1636.0,
            "Aug": 1634.0,
            "Sep": 1634.0,
            "Oct": 571.0,
            "Nov": 1350.0,
            "Dec": 1717.0
        },
        "categories": [
            "BKS",
            "FUR",
            "SPR"
        ]
    }
    ];

    return { categories, sales: salesSummaries };  
  }
 }
