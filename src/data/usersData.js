const usersData = [
    {
        "country": "India",
        "gender": {
            "male": 700000,
            "female": 500000,
            "other": 20000
        },
        "ageGroup": {
            "children": 150000,
            "teen": 200000,
            "adults": 650000,
            "elders": 220000
        },
        "yearWiseGrowth": {
            "2021": { "installations": 300000, "users": 250000 },
            "2022": { "installations": 450000, "users": 400000 },
            "2023": { "installations": 650000, "users": 600000 },
            "2024": { "installations": 820000, "users": 750000 }
        },
        "user_categories_by_time": {
            "1hour": 120000,
            "2hours": 220000,
            "3hours": 300000,
            "4hours": 250000,
            ">5hours": 180000
        }
    },
    {
        "country": "United States",
        "gender": {
            "male": 450000,
            "female": 480000,
            "other": 30000
        },
        "ageGroup": {
            "children": 90000,
            "teen": 120000,
            "adults": 520000,
            "elders": 230000
        },
        "yearWiseGrowth": {
            "2021": { "installations": 280000, "users": 240000 },
            "2022": { "installations": 380000, "users": 330000 },
            "2023": { "installations": 520000, "users": 480000 },
            "2024": { "installations": 600000, "users": 550000 }
        },
        "user_categories_by_time": {
            "1hour": 100000,
            "2hours": 180000,
            "3hours": 260000,
            "4hours": 200000,
            ">5hours": 160000
        }
    },
    {
        "country": "United Kingdom",
        "gender": {
            "male": 200000,
            "female": 220000,
            "other": 15000
        },
        "ageGroup": {
            "children": 40000,
            "teen": 60000,
            "adults": 260000,
            "elders": 75000
        },
        "yearWiseGrowth": {
            "2021": { "installations": 120000, "users": 100000 },
            "2022": { "installations": 180000, "users": 160000 },
            "2023": { "installations": 260000, "users": 230000 },
            "2024": { "installations": 320000, "users": 290000 }
        },
        "user_categories_by_time": {
            "1hour": 50000,
            "2hours": 90000,
            "3hours": 140000,
            "4hours": 100000,
            ">5hours": 65000
        }
    },
    {
        "country": "Germany",
        "gender": {
            "male": 180000,
            "female": 160000,
            "other": 12000
        },
        "ageGroup": {
            "children": 35000,
            "teen": 50000,
            "adults": 210000,
            "elders": 57000
        },
        "yearWiseGrowth": {
            "2021": { "installations": 110000, "users": 95000 },
            "2022": { "installations": 160000, "users": 140000 },
            "2023": { "installations": 220000, "users": 200000 },
            "2024": { "installations": 270000, "users": 240000 }
        },
        "user_categories_by_time": {
            "1hour": 42000,
            "2hours": 78000,
            "3hours": 110000,
            "4hours": 82000,
            ">5hours": 60000
        }
    },
    {
        "country": "Brazil",
        "gender": {
            "male": 320000,
            "female": 350000,
            "other": 18000
        },
        "ageGroup": {
            "children": 80000,
            "teen": 110000,
            "adults": 380000,
            "elders": 118000
        },
        "yearWiseGrowth": {
            "2021": { "installations": 190000, "users": 170000 },
            "2022": { "installations": 260000, "users": 230000 },
            "2023": { "installations": 350000, "users": 310000 },
            "2024": { "installations": 420000, "users": 380000 }
        },
        "user_categories_by_time": {
            "1hour": 70000,
            "2hours": 130000,
            "3hours": 180000,
            "4hours": 140000,
            ">5hours": 95000
        }
    },
    {
        "country": "Canada",
        "gender": {
            "male": 150000,
            "female": 170000,
            "other": 10000
        },
        "ageGroup": {
            "children": 30000,
            "teen": 45000,
            "adults": 190000,
            "elders": 65000
        },
        "yearWiseGrowth": {
            "2021": { "installations": 90000, "users": 80000 },
            "2022": { "installations": 130000, "users": 115000 },
            "2023": { "installations": 190000, "users": 170000 },
            "2024": { "installations": 240000, "users": 210000 }
        },
        "user_categories_by_time": {
            "1hour": 35000,
            "2hours": 65000,
            "3hours": 90000,
            "4hours": 70000,
            ">5hours": 55000
        }
    },
    {
        "country": "Australia",
        "gender": {
            "male": 140000,
            "female": 150000,
            "other": 9000
        },
        "ageGroup": {
            "children": 28000,
            "teen": 42000,
            "adults": 175000,
            "elders": 54000
        },
        "yearWiseGrowth": {
            "2021": { "installations": 85000, "users": 75000 },
            "2022": { "installations": 120000, "users": 105000 },
            "2023": { "installations": 170000, "users": 150000 },
            "2024": { "installations": 215000, "users": 190000 }
        },
        "user_categories_by_time": {
            "1hour": 32000,
            "2hours": 60000,
            "3hours": 85000,
            "4hours": 68000,
            ">5hours": 48000
        }
    },
    {
        "country": "Japan",
        "gender": {
            "male": 300000,
            "female": 290000,
            "other": 15000
        },
        "ageGroup": {
            "children": 50000,
            "teen": 80000,
            "adults": 350000,
            "elders": 125000
        },
        "yearWiseGrowth": {
            "2021": { "installations": 180000, "users": 160000 },
            "2022": { "installations": 240000, "users": 220000 },
            "2023": { "installations": 320000, "users": 290000 },
            "2024": { "installations": 380000, "users": 340000 }
        },
        "user_categories_by_time": {
            "1hour": 65000,
            "2hours": 115000,
            "3hours": 160000,
            "4hours": 125000,
            ">5hours": 90000
        }
    },
    {
        "country": "France",
        "gender": {
            "male": 210000,
            "female": 230000,
            "other": 14000
        },
        "ageGroup": {
            "children": 42000,
            "teen": 62000,
            "adults": 280000,
            "elders": 70000
        },
        "yearWiseGrowth": {
            "2021": { "installations": 130000, "users": 115000 },
            "2022": { "installations": 190000, "users": 170000 },
            "2023": { "installations": 260000, "users": 235000 },
            "2024": { "installations": 310000, "users": 280000 }
        },
        "user_categories_by_time": {
            "1hour": 52000,
            "2hours": 95000,
            "3hours": 135000,
            "4hours": 102000,
            ">5hours": 72000
        }
    },
    {
        "country": "South Korea",
        "gender": {
            "male": 190000,
            "female": 180000,
            "other": 11000
        },
        "ageGroup": {
            "children": 36000,
            "teen": 58000,
            "adults": 240000,
            "elders": 47000
        },
        "yearWiseGrowth": {
            "2021": { "installations": 120000, "users": 105000 },
            "2022": { "installations": 170000, "users": 150000 },
            "2023": { "installations": 230000, "users": 205000 },
            "2024": { "installations": 290000, "users": 260000 }
        },
        "user_categories_by_time": {
            "1hour": 48000,
            "2hours": 88000,
            "3hours": 125000,
            "4hours": 96000,
            ">5hours": 69000
        }
    }
];
export default usersData;
