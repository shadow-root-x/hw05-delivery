```
PS C:\Users\Administrator\Desktop\ლოლიტა> node  delivery.js
For a 42 GEL order delivered 6 km away (member: false), the delivery fee is 6 GEL and the final total is 48 GEL.
PS C:\Users\Administrator\Desktop\ლოლიტა> node  delivery.js
For a 42 GEL order delivered 6 km away (member: true), the delivery fee is 0 GEL and the final total is 42 GEL.
PS C:\Users\Administrator\Desktop\ლოლიტა> node  delivery.js
For a 60 GEL order delivered 6 km away (member: false), the delivery fee is 0 GEL and the final total is 60 GEL.
```


1. წევრი
```
For a 42 GEL order delivered 6 km away (member: true), the delivery fee is 0 GEL and the final total is 42 GEL.
```

2. დიდი შეკვეთა
```
For a 60 GEL order delivered 6 km away (member: false), the delivery fee is 0 GEL and the final total is 60 GEL.
```

3. პატარა შეკვეთა შორს
```
For a 20 GEL order delivered 15 km away (member: false), the delivery fee is 10.5 GEL and the final total is 30.5 GEL.
```

 შეცდომა რომელსაც წავაწყდი

SyntaxError: Missing initializer in const declaration

const deliveryFee; დავწერე მნიშვნელობის გარეშე, const-ს კი გამოცხადებისას მნიშვნელობა აუცილებლად სჭირდება.

გასწორება: const-ის ნაცვლად let გამოვიყენე.
