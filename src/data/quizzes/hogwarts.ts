import { Quiz } from '../types'

/**
 * Квиз "На какой факультет Хогвартса ты попадёшь?"
 */
export const hogwartsQuiz: Quiz = {
  id: 'hogwarts',
  title: 'Какой ты факультет Хогвартса?',
  subtitle: 'Распределяющая шляпа ждёт тебя!',
  emoji: '🧙',
  coverImage: '🧙',
  backgroundColor: '#1A1A2E',
  accentColor: '#D4AF37',
  shareHashtag: '#HogwartsQuiz',
  
  characters: [
    {
      id: 'gryffindor',
      name: 'Гриффиндор',
      description: 'Ты храбрый и благородный! Не боишься рисковать ради правого дела и всегда защищаешь слабых.',
      traits: ['Храбрый', 'Благородный', 'Решительный', 'Рыцарь'],
      emoji: '🦁',
      image: '🦁',
      color: '#740001',
      quote: 'Храбрость живёт в сердце!',
    },
    {
      id: 'slytherin',
      name: 'Слизерин',
      description: 'Ты амбициозный и хитрый! Знаешь чего хочешь и умеешь добиваться своих целей любыми путями.',
      traits: ['Амбициозный', 'Хитрый', 'Целеустремлённый', 'Лидер'],
      emoji: '🐍',
      image: '🐍',
      color: '#1A472A',
      quote: 'Величие достигается упорством!',
    },
    {
      id: 'ravenclaw',
      name: 'Когтевран',
      description: 'Ты мудрый и любознательный! Обожаешь учиться и докапываться до истины во всём.',
      traits: ['Мудрый', 'Любознательный', 'Творческий', 'Интеллектуал'],
      emoji: '🦅',
      image: '🦅',
      color: '#0E1A40',
      quote: 'Знание — сила!',
    },
    {
      id: 'hufflepuff',
      name: 'Пуффендуй',
      description: 'Ты верный и трудолюбивый! Ценишь честность и дружбу, и всегда готов прийти на помощь.',
      traits: ['Верный', 'Трудолюбивый', 'Добрый', 'Честный'],
      emoji: '🦡',
      image: '🦡',
      color: '#EEB939',
      quote: 'Дружба важнее всего!',
    },
  ],

  questions: [
    {
      id: 'q1',
      text: 'Ты нашёл кошелёк с деньгами. Что сделаешь?',
      emoji: '👛',
      answers: [
        { id: 'a1', text: 'Буду искать владельца!', emoji: '🔍', points: { gryffindor: 2, hufflepuff: 2 } },
        { id: 'a2', text: 'Подумаю как лучше поступить', emoji: '🤔', points: { slytherin: 2, ravenclaw: 1 } },
        { id: 'a3', text: 'Отнесу в полицию', emoji: '👮', points: { hufflepuff: 3 } },
        { id: 'a4', text: 'Изучу содержимое для информации', emoji: '📋', points: { ravenclaw: 3 } },
      ],
    },
    {
      id: 'q2',
      text: 'Какой предмет в Хогвартсе тебе интереснее?',
      emoji: '📚',
      answers: [
        { id: 'a1', text: 'Защита от тёмных искусств', emoji: '⚔️', points: { gryffindor: 3 } },
        { id: 'a2', text: 'Зельеварение', emoji: '🧪', points: { slytherin: 3 } },
        { id: 'a3', text: 'Заклинания и чары', emoji: '✨', points: { ravenclaw: 3 } },
        { id: 'a4', text: 'Уход за магическими существами', emoji: '🦄', points: { hufflepuff: 3 } },
      ],
    },
    {
      id: 'q3',
      text: 'Твой друг попал в беду. Твои действия?',
      emoji: '🆘',
      answers: [
        { id: 'a1', text: 'Бросаюсь на помощь сразу!', emoji: '🏃', points: { gryffindor: 3 } },
        { id: 'a2', text: 'Оцениваю ситуацию и составляю план', emoji: '📝', points: { slytherin: 2, ravenclaw: 2 } },
        { id: 'a3', text: 'Ищу умное решение', emoji: '💡', points: { ravenclaw: 3 } },
        { id: 'a4', text: 'Зову на помощь и поддерживаю друга', emoji: '🤝', points: { hufflepuff: 3 } },
      ],
    },
    {
      id: 'q4',
      text: 'Что ты ценишь больше всего?',
      emoji: '💎',
      answers: [
        { id: 'a1', text: 'Храбрость и честь', emoji: '🦁', points: { gryffindor: 3 } },
        { id: 'a2', text: 'Успех и власть', emoji: '👑', points: { slytherin: 3 } },
        { id: 'a3', text: 'Знания и мудрость', emoji: '📖', points: { ravenclaw: 3 } },
        { id: 'a4', text: 'Дружбу и верность', emoji: '💛', points: { hufflepuff: 3 } },
      ],
    },
    {
      id: 'q5',
      text: 'Каким будет твой патронус?',
      emoji: '🌟',
      answers: [
        { id: 'a1', text: 'Лев или олень', emoji: '🦁', points: { gryffindor: 3 } },
        { id: 'a2', text: 'Змея или лиса', emoji: '🦊', points: { slytherin: 3 } },
        { id: 'a3', text: 'Орёл или ворон', emoji: '🦅', points: { ravenclaw: 3 } },
        { id: 'a4', text: 'Барсук или собака', emoji: '🐕', points: { hufflepuff: 3 } },
      ],
    },
    {
      id: 'q6',
      text: 'Какую комнату ты бы выбрал?',
      emoji: '🚪',
      answers: [
        { id: 'a1', text: 'Башню с видом на поле для квиддича', emoji: '🏰', points: { gryffindor: 3 } },
        { id: 'a2', text: 'Подземелье с секретами', emoji: '🕯️', points: { slytherin: 3 } },
        { id: 'a3', text: 'Библиотеку с редкими книгами', emoji: '📚', points: { ravenclaw: 3 } },
        { id: 'a4', text: 'Уютную комнату у кухни', emoji: '🍪', points: { hufflepuff: 3 } },
      ],
    },
    {
      id: 'q7',
      text: 'Что скажет о тебе Распределяющая шляпа?',
      emoji: '🎩',
      answers: [
        { id: 'a1', text: '"Какая смелость в сердце!"', emoji: '❤️', points: { gryffindor: 3 } },
        { id: 'a2', text: '"Какие большие амбиции!"', emoji: '🌟', points: { slytherin: 3 } },
        { id: 'a3', text: '"Какой острый ум!"', emoji: '🧠', points: { ravenclaw: 3 } },
        { id: 'a4', text: '"Какое доброе сердце!"', emoji: '💛', points: { hufflepuff: 3 } },
      ],
    },
    {
      id: 'q8',
      text: 'Твой подход к домашнему заданию?',
      emoji: '✏️',
      answers: [
        { id: 'a1', text: 'Делаю быстро и бегу играть', emoji: '⚡', points: { gryffindor: 3 } },
        { id: 'a2', text: 'Делаю стратегически важное', emoji: '🎯', points: { slytherin: 3 } },
        { id: 'a3', text: 'Изучаю тему глубже чем надо', emoji: '🔬', points: { ravenclaw: 3 } },
        { id: 'a4', text: 'Делаю старательно и аккуратно', emoji: '📝', points: { hufflepuff: 3 } },
      ],
    },
    {
      id: 'q9',
      text: 'Что бы ты увидел в Зеркале Еиналеж?',
      emoji: '🪞',
      answers: [
        { id: 'a1', text: 'Себя героем, спасающим мир', emoji: '🦸', points: { gryffindor: 3 } },
        { id: 'a2', text: 'Себя успешным и влиятельным', emoji: '💼', points: { slytherin: 3 } },
        { id: 'a3', text: 'Себя познавшим все тайны мира', emoji: '🌌', points: { ravenclaw: 3 } },
        { id: 'a4', text: 'Себя в окружении любящих друзей', emoji: '👨‍👩‍👧‍👦', points: { hufflepuff: 3 } },
      ],
    },
    {
      id: 'q10',
      text: 'Твой девиз?',
      emoji: '📜',
      answers: [
        { id: 'a1', text: 'Смелость побеждает всё!', emoji: '🦁', points: { gryffindor: 3 } },
        { id: 'a2', text: 'Цель оправдывает средства', emoji: '🐍', points: { slytherin: 3 } },
        { id: 'a3', text: 'Знание — ключ ко всему', emoji: '🦅', points: { ravenclaw: 3 } },
        { id: 'a4', text: 'Вместе мы сильнее', emoji: '🦡', points: { hufflepuff: 3 } },
      ],
    },
  ],
}

