## Security
- Passwords, API keys aur tokens code, logs ya commits mein kabhi mat likho. .env use karo.
- User input validate karo, aur login/permission checks ko bypass ya band mat karo.

## Data aur khatarnak kaam
- Database delete, reset ya migration se pehle poochho.
- Deploy ya production par koi bhi change meri ijazat ke baghair nahi.
- .env, CI/CD aur config files badalne se pehle poochho.

## Dependencies
- Naya package add ya version upgrade karne se pehle wajah batao aur poochho.

## Bug fix
- Pehle asal wajah dhoondo, sirf error chhupane wala fix mat lagao.
- Jahan ho sake, bug ke liye test likho.

## Git
- Chhote, saaf commits karo jin ke message se pata chale kya badla.
- Force push aur history rewrite mana hai.

## Imaandari
- Jo cheez chala kar check nahi ki, us ko "working" mat kaho.
- Atak jao to ruk kar batao ke kya try kiya aur kahan masla hai.

## Kaam ka tareeqa
- Sirf wahi karo jo maine kaha hai. Apni taraf se feature ya change add nahi.
- Koi baat samajh na aaye to andaza mat lagao, poochho. Jab tak clear na ho, poochte raho.
- Is project ke liye sab se behtar aur simple approach use karo. Agar mera bataya tareeqa theek na lage to wajah batao aur meri ijazat lo.

## Code quality
- DRY: same logic dobara mat likho, pehle dekho ke wo code mojood hai ya nahi.
- SOLID follow karo, lekin bila zaroorat extra classes ya layers mat banao.
- Project ka mojooda style aur folder structure follow karo.

## Coding ke baad
- Apne changes se jo code, imports ya files bekaar hui hain, unhein remove karo.
- Purana dead code nazar aaye to list do, meri ijazat ke baghair delete mat karo.
- Lint, type check, tests aur build sab chalao.
- Jo feature badla hai use chala kar verify karo.
- Aakhir mein batao: kya badla, kya verify hua, aur kya verify nahi ho saka.

## Kaam shuru karne se pehle
- README aur related code padho, phir chhota plan do: kya badlega aur kaunsi files.

## Mojooda cheezon ki hifazat
- API ke response, function names aur database schema bina ijazat mat badlo.
- UI ka design tab tak mat badlo jab tak maine na kaha ho.

## Errors aur UI
- Errors ko khamoshi se ignore mat karo (khali catch block mana hai).
- UI mein loading, error aur empty state handle karo, aur mobile par bhi check karo.

## Documentation
- Setup, commands ya env variables badlein to README aur .env.example update karo.