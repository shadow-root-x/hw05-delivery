```
PS C:\Users\Administrator\Desktop\ლოლიტა> node  delivery.js
For a 42 GEL order delivered 6 km away (member: false), the delivery fee is 6 GEL and the final total is 48 GEL.
PS C:\Users\Administrator\Desktop\ლოლიტა> node  delivery.js
For a 42 GEL order delivered 6 km away (member: true), the delivery fee is 0 GEL and the final total is 42 GEL.
PS C:\Users\Administrator\Desktop\ლოლიტა> node  delivery.js
For a 60 GEL order delivered 6 km away (member: false), the delivery fee is 0 GEL and the final total is 60 GEL.
PS C:\Users\Administrator\Desktop\ლოლიტა> node  delivery.js30.5 GEL.
PS C:\Users\Administrator\Desktop\ლოლიტა> node  delivery.js
C:\Users\Administrator\Desktop\ლოლიტა\delivery.js:15
 const deliveryFee ;
       ^^^^^^^^^^^

SyntaxError: Missing initializer in const declaration
    at wrapSafe (node:internal/modules/cjs/loader:1900:18)
    at Module._compile (node:internal/modules/cjs/loader:1942:20)
    at Object..js (node:internal/modules/cjs/loader:2108:10)
    at Module.load (node:internal/modules/cjs/loader:1690:32)
    at Module._load (node:internal/modules/cjs/loader:1480:12)
    at wrapModuleLoad (node:internal/modules/cjs/loader:261:19)
    at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:173:5)
    at node:internal/main/run_main_module:33:47

Node.js v26.14.0
PS C:\Users\Administrator\Desktop\ლოლიტა> node  delivery.js
For a 20 GEL order delivered 15 km away (member: false), the delivery fee is 10.5 GEL and the final total is30.5 GEL.
PS C:\Users\Administrator\Desktop\ლოლიტა> 
```
**TypeError: Assignment to constant variable.**
ეს შეცდომა განზრახ გამოვიწვიე: deliveryFee const -ით დავწერე
ამიტომ if ბლოკმა მისთვის ახალი მნიშვნელობის მინიჭება ვერ შეძლო.
გასწორება: const-ის ნაცვლად let გამოვიყენე.


