# Molecular Docking Error Analysis

## Error Message
```
เกิดข้อผิดพลาด: [ { "expected": "string", "code": "invalid_type", "path": [ "selectedCompounds", 0 ], "message": "Invalid input: expected string, received object" }, ...
```

## Root Cause
- selectedCompounds ถูกเก็บเป็น array of objects ไม่ใช่ array of strings
- Virtual Screening บันทึกข้อมูลเป็น objects เช่น { name: "Coenzyme Q10", ... }
- แต่ Molecular Docking คาดหวัง array of strings

## Solution
1. แก้ไข Frontend ให้ส่ง compound names แทน objects
2. หรือแก้ไข Backend ให้รับ objects และ extract names
