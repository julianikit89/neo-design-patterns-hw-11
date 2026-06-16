# neo-design-patterns-hw-11

У проєкті реалізовано обробку записів із JSON-файлу через патерни:

- Chain of Responsibility (Ланцюжок відповідальностей)
- Mediator (Посередник)

В терміналі:
Встановлення залежностей: npm install
Запуск проєкту: npx ts-node ./src/main.ts

# Mediator

Патерн Mediator реалізовано у класі ProcessingMediator.

ProcessingMediator централізує збереження результатів.

Якщо запис успішно оброблений, він передається у метод:

mediator.onSuccess(record);

# Як додати новий тип запису

Додати новий тип у src/models/DataRecord.ts.
Створити потрібні handler-и у папці src/chain/handlers/.
Створити новий chain у папці src/chain/chains/.
Створити writer у папці src/mediator/writers/.
Додати маршрутизацію нового типу у ProcessingMediator.
Додати новий chain у handlerMap у файлі src/main.ts.
