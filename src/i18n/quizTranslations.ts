// Переводы для данных квизов (вопросы, ответы, персонажи)
import { Language } from './translations'
import { Quiz, QuizResult } from '../data/types'

// Типы для переводов квизов
export interface QuizTranslation {
  title: string
  subtitle: string
  characters: {
    [characterId: string]: {
      name: string
      description: string
      traits: string[]
      quote: string
    }
  }
  questions: {
    [questionId: string]: {
      text: string
      answers: {
        [answerId: string]: {
          text: string
        }
      }
    }
  }
}

// Переводы для всех квизов на всех языках
export const quizTranslations: Record<string, Record<Language, QuizTranslation>> = {
  minecraft: {
    ru: {
      title: 'Кто ты из Minecraft?',
      subtitle: 'Узнай какой моб или персонаж тебе ближе!',
      characters: {
        steve: {
          name: 'Стив',
          description: 'Ты настоящий исследователь и первопроходец! Тебя не пугают трудности, ты всегда готов к новым приключениям и умеешь находить выход из любой ситуации.',
          traits: ['Храбрый', 'Исследователь', 'Выносливый', 'Находчивый'],
          quote: 'Каждый новый день — это новое приключение!',
        },
        alex: {
          name: 'Алекс',
          description: 'Ты творческая личность с богатым воображением! Строишь невероятные вещи и превращаешь обычное в необычное.',
          traits: ['Творческий', 'Строитель', 'Изобретательный', 'Оптимист'],
          quote: 'Нет границ для воображения!',
        },
        creeper: {
          name: 'Крипер',
          description: 'Ты загадочный и непредсказуемый! Иногда взрываешься от эмоций, но это делает тебя уникальным.',
          traits: ['Загадочный', 'Эмоциональный', 'Непредсказуемый', 'Уникальный'],
          quote: 'Ссссс... БУМ!',
        },
        enderman: {
          name: 'Эндермен',
          description: 'Ты спокойный и задумчивый! Предпочитаешь одиночество и глубокие размышления.',
          traits: ['Спокойный', 'Задумчивый', 'Одиночка', 'Мудрый'],
          quote: 'Молчание — золото.',
        },
        wolf: {
          name: 'Волк',
          description: 'Ты верный друг и защитник! Ценишь дружбу и всегда готов прийти на помощь.',
          traits: ['Верный', 'Дружелюбный', 'Защитник', 'Преданный'],
          quote: 'Дружба — это всё!',
        },
      },
      questions: {
        q1: {
          text: 'Ты попал в новый мир Minecraft. Что делаешь первым?',
          answers: {
            a1: { text: 'Рублю деревья и строю дом' },
            a2: { text: 'Исследую территорию вокруг' },
            a3: { text: 'Ищу красивое место для базы' },
            a4: { text: 'Наблюдаю и изучаю мобов' },
            a5: { text: 'Ищу волка чтобы приручить' },
          },
        },
        q2: {
          text: 'Твоё любимое занятие в выходной?',
          answers: {
            a1: { text: 'Гулять и изучать новые места' },
            a2: { text: 'Рисовать, мастерить, творить' },
            a3: { text: 'Тихо сидеть дома одному' },
            a4: { text: 'Играть с друзьями' },
            a5: { text: 'Устроить вечеринку-сюрприз' },
          },
        },
        q3: {
          text: 'Как ты реагируешь на проблемы?',
          answers: {
            a1: { text: 'Решаю их сразу и смело' },
            a2: { text: 'Обдумываю и ищу лучшее решение' },
            a3: { text: 'Избегаю конфликтов' },
            a4: { text: 'Обращаюсь за помощью к друзьям' },
            a5: { text: 'Паникую, но потом справляюсь' },
          },
        },
      },
    },
    en: {
      title: 'Who are you from Minecraft?',
      subtitle: 'Find out which mob or character is closest to you!',
      characters: {
        steve: {
          name: 'Steve',
          description: 'You are a true explorer and pioneer! Difficulties don\'t scare you, you are always ready for new adventures and know how to find a way out of any situation.',
          traits: ['Brave', 'Explorer', 'Enduring', 'Resourceful'],
          quote: 'Every new day is a new adventure!',
        },
        alex: {
          name: 'Alex',
          description: 'You are a creative person with a rich imagination! You build incredible things and turn ordinary into extraordinary.',
          traits: ['Creative', 'Builder', 'Inventive', 'Optimist'],
          quote: 'There are no limits to imagination!',
        },
        creeper: {
          name: 'Creeper',
          description: 'You are mysterious and unpredictable! Sometimes you explode with emotions, but that makes you unique.',
          traits: ['Mysterious', 'Emotional', 'Unpredictable', 'Unique'],
          quote: 'Sssss... BOOM!',
        },
        enderman: {
          name: 'Enderman',
          description: 'You are calm and thoughtful! You prefer solitude and deep reflection.',
          traits: ['Calm', 'Thoughtful', 'Loner', 'Wise'],
          quote: 'Silence is golden.',
        },
        wolf: {
          name: 'Wolf',
          description: 'You are a loyal friend and protector! You value friendship and are always ready to help.',
          traits: ['Loyal', 'Friendly', 'Protector', 'Devoted'],
          quote: 'Friendship is everything!',
        },
      },
      questions: {
        q1: {
          text: 'You entered a new Minecraft world. What do you do first?',
          answers: {
            a1: { text: 'Chop trees and build a house' },
            a2: { text: 'Explore the area around' },
            a3: { text: 'Look for a beautiful place for a base' },
            a4: { text: 'Observe and study mobs' },
            a5: { text: 'Look for a wolf to tame' },
          },
        },
        q2: {
          text: 'Your favorite activity on weekends?',
          answers: {
            a1: { text: 'Walk and explore new places' },
            a2: { text: 'Draw, craft, create' },
            a3: { text: 'Sit quietly at home alone' },
            a4: { text: 'Play with friends' },
            a5: { text: 'Throw a surprise party' },
          },
        },
        q3: {
          text: 'How do you react to problems?',
          answers: {
            a1: { text: 'Solve them immediately and bravely' },
            a2: { text: 'Think it over and find the best solution' },
            a3: { text: 'Avoid conflicts' },
            a4: { text: 'Ask friends for help' },
            a5: { text: 'Panic, but then cope' },
          },
        },
      },
    },
    es: {
      title: '¿Quién eres de Minecraft?',
      subtitle: '¡Descubre qué mob o personaje es más cercano a ti!',
      characters: {
        steve: {
          name: 'Steve',
          description: '¡Eres un verdadero explorador y pionero! Las dificultades no te asustan, siempre estás listo para nuevas aventuras y sabes cómo encontrar una salida a cualquier situación.',
          traits: ['Valiente', 'Explorador', 'Resistente', 'Ingenioso'],
          quote: '¡Cada nuevo día es una nueva aventura!',
        },
        alex: {
          name: 'Alex',
          description: '¡Eres una persona creativa con una rica imaginación! Construyes cosas increíbles y conviertes lo ordinario en extraordinario.',
          traits: ['Creativo', 'Constructor', 'Inventivo', 'Optimista'],
          quote: '¡No hay límites para la imaginación!',
        },
        creeper: {
          name: 'Creeper',
          description: '¡Eres misterioso e impredecible! A veces explotas con emociones, pero eso te hace único.',
          traits: ['Misterioso', 'Emocional', 'Impredecible', 'Único'],
          quote: '¡Sssss... BOOM!',
        },
        enderman: {
          name: 'Enderman',
          description: '¡Eres tranquilo y reflexivo! Prefieres la soledad y la reflexión profunda.',
          traits: ['Tranquilo', 'Reflexivo', 'Solitario', 'Sabio'],
          quote: 'El silencio es oro.',
        },
        wolf: {
          name: 'Lobo',
          description: '¡Eres un amigo leal y protector! Valoras la amistad y siempre estás listo para ayudar.',
          traits: ['Leal', 'Amigable', 'Protector', 'Devoto'],
          quote: '¡La amistad lo es todo!',
        },
      },
      questions: {
        q1: {
          text: 'Entraste a un nuevo mundo de Minecraft. ¿Qué haces primero?',
          answers: {
            a1: { text: 'Cortar árboles y construir una casa' },
            a2: { text: 'Explorar el área alrededor' },
            a3: { text: 'Buscar un lugar hermoso para una base' },
            a4: { text: 'Observar y estudiar mobs' },
            a5: { text: 'Buscar un lobo para domesticar' },
          },
        },
        q2: {
          text: '¿Tu actividad favorita los fines de semana?',
          answers: {
            a1: { text: 'Caminar y explorar nuevos lugares' },
            a2: { text: 'Dibujar, crear, hacer manualidades' },
            a3: { text: 'Sentarse tranquilamente en casa solo' },
            a4: { text: 'Jugar con amigos' },
            a5: { text: 'Organizar una fiesta sorpresa' },
          },
        },
        q3: {
          text: '¿Cómo reaccionas a los problemas?',
          answers: {
            a1: { text: 'Los resuelvo inmediatamente y con valentía' },
            a2: { text: 'Lo pienso y busco la mejor solución' },
            a3: { text: 'Evito conflictos' },
            a4: { text: 'Pido ayuda a amigos' },
            a5: { text: 'Entro en pánico, pero luego lo supero' },
          },
        },
        q4: {
          text: '¿Cuál es tu color favorito?',
          answers: {
            a1: { text: 'Azul' },
            a2: { text: 'Naranja o amarillo' },
            a3: { text: 'Verde' },
            a4: { text: 'Morado o negro' },
            a5: { text: 'Gris o blanco' },
          },
        },
        q5: {
          text: '¿Qué es más importante: amigos o aventuras?',
          answers: {
            a1: { text: '¡Aventuras - esa es mi vida!' },
            a2: { text: 'Amigos, pero la creatividad también es importante' },
            a3: { text: 'Me siento bien solo también' },
            a4: { text: '¡Amigos - todo!' },
            a5: { text: 'Me encanta sorprender a la gente' },
          },
        },
        q6: {
          text: '¿Cómo te comportas en una nueva compañía?',
          answers: {
            a1: { text: 'Conozco a todos de inmediato' },
            a2: { text: 'Muestro mis talentos' },
            a3: { text: 'Me quedo al margen y observo' },
            a4: { text: 'Hago algo inusual' },
            a5: { text: 'Encuentro un amigo y me quedo cerca' },
          },
        },
        q7: {
          text: '¿Tu superpoder?',
          answers: {
            a1: { text: 'Resistencia increíble' },
            a2: { text: 'Imaginación sin límites' },
            a3: { text: 'Teletransportación' },
            a4: { text: 'Fuerza explosiva' },
            a5: { text: 'Lealtad y protección' },
          },
        },
        q8: {
          text: '¿Qué te asusta?',
          answers: {
            a1: { text: '¡Nada! ¡Soy valiente!' },
            a2: { text: 'Rutina aburrida' },
            a3: { text: 'Cuando me miran fijamente' },
            a4: { text: 'Agua' },
            a5: { text: 'Soledad' },
          },
        },
        q9: {
          text: '¿Cómo descansas?',
          answers: {
            a1: { text: 'Planifico el próximo viaje' },
            a2: { text: 'Me dedico a mis pasatiempos' },
            a3: { text: 'Miro por la ventana y pienso' },
            a4: { text: 'Preparo una sorpresa para alguien' },
            a5: { text: 'Abrazo a mis seres queridos' },
          },
        },
        q10: {
          text: '¿Tu lema?',
          answers: {
            a1: { text: '¡Adelante a las aventuras!' },
            a2: { text: '¡Crea e inspira!' },
            a3: { text: 'Sé un misterio' },
            a4: { text: '¡Sorprende al mundo!' },
            a5: { text: '¡Juntos somos fuertes!' },
          },
        },
      },
    },
    pt: {
      title: 'Quem você é do Minecraft?',
      subtitle: 'Descubra qual mob ou personagem está mais próximo de você!',
      characters: {
        steve: {
          name: 'Steve',
          description: 'Você é um verdadeiro explorador e pioneiro! As dificuldades não te assustam, você está sempre pronto para novas aventuras e sabe como encontrar uma saída para qualquer situação.',
          traits: ['Corajoso', 'Explorador', 'Resiliente', 'Inventivo'],
          quote: 'Cada novo dia é uma nova aventura!',
        },
        alex: {
          name: 'Alex',
          description: 'Você é uma pessoa criativa com uma imaginação rica! Constrói coisas incríveis e transforma o comum em extraordinário.',
          traits: ['Criativo', 'Construtor', 'Inventivo', 'Otimista'],
          quote: 'Não há limites para a imaginação!',
        },
        creeper: {
          name: 'Creeper',
          description: 'Você é misterioso e imprevisível! Às vezes explode de emoções, mas isso te torna único.',
          traits: ['Misterioso', 'Emocional', 'Imprevisível', 'Único'],
          quote: 'Sssss... BOOM!',
        },
        enderman: {
          name: 'Enderman',
          description: 'Você é calmo e pensativo! Prefere solidão e reflexões profundas.',
          traits: ['Calmo', 'Pensativo', 'Solitário', 'Sábio'],
          quote: 'O silêncio é ouro.',
        },
        wolf: {
          name: 'Lobo',
          description: 'Você é um amigo leal e protetor! Valoriza a amizade e está sempre pronto para ajudar.',
          traits: ['Leal', 'Amigável', 'Protetor', 'Dedicado'],
          quote: 'A amizade é tudo!',
        },
      },
      questions: {
        q1: {
          text: 'Você chegou em um novo mundo do Minecraft. O que faz primeiro?',
          answers: {
            a1: { text: 'Corto árvores e construo uma casa' },
            a2: { text: 'Exploro o território ao redor' },
            a3: { text: 'Procuro um lugar bonito para uma base' },
            a4: { text: 'Observo e estudo os mobs' },
            a5: { text: 'Procuro um lobo para domesticar' },
          },
        },
        q2: {
          text: 'Sua atividade favorita no fim de semana?',
          answers: {
            a1: { text: 'Caminhar e explorar novos lugares' },
            a2: { text: 'Desenhar, fazer artesanato, criar' },
            a3: { text: 'Ficar quieto em casa sozinho' },
            a4: { text: 'Brincar com amigos' },
            a5: { text: 'Fazer uma festa surpresa' },
          },
        },
        q3: {
          text: 'Como você reage a problemas?',
          answers: {
            a1: { text: 'Resolvo imediatamente e com coragem' },
            a2: { text: 'Penso e procuro a melhor solução' },
            a3: { text: 'Evito conflitos' },
            a4: { text: 'Peço ajuda aos amigos' },
            a5: { text: 'Entro em pânico, mas depois me viro' },
          },
        },
        q4: {
          text: 'Qual é sua cor favorita?',
          answers: {
            a1: { text: 'Azul' },
            a2: { text: 'Laranja ou amarelo' },
            a3: { text: 'Verde' },
            a4: { text: 'Roxo ou preto' },
            a5: { text: 'Cinza ou branco' },
          },
        },
        q5: {
          text: 'O que é mais importante: amigos ou aventuras?',
          answers: {
            a1: { text: 'Aventuras - essa é minha vida!' },
            a2: { text: 'Amigos, mas criatividade também é importante' },
            a3: { text: 'Estou bem sozinho também' },
            a4: { text: 'Amigos - tudo!' },
            a5: { text: 'Adoro surpreender as pessoas' },
          },
        },
        q6: {
          text: 'Como você se comporta em uma nova companhia?',
          answers: {
            a1: { text: 'Conheço todos imediatamente' },
            a2: { text: 'Mostro meus talentos' },
            a3: { text: 'Fico à margem e observo' },
            a4: { text: 'Faço algo incomum' },
            a5: { text: 'Encontro um amigo e fico perto' },
          },
        },
        q7: {
          text: 'Seu superpoder?',
          answers: {
            a1: { text: 'Resistência incrível' },
            a2: { text: 'Imaginação sem limites' },
            a3: { text: 'Teletransporte' },
            a4: { text: 'Força explosiva' },
            a5: { text: 'Lealdade e proteção' },
          },
        },
        q8: {
          text: 'O que te assusta?',
          answers: {
            a1: { text: 'Nada! Sou corajoso!' },
            a2: { text: 'Rotina chata' },
            a3: { text: 'Quando me olham fixamente' },
            a4: { text: 'Água' },
            a5: { text: 'Solidão' },
          },
        },
        q9: {
          text: 'Como você descansa?',
          answers: {
            a1: { text: 'Planejo a próxima viagem' },
            a2: { text: 'Me dedico aos meus hobbies' },
            a3: { text: 'Olho pela janela e penso' },
            a4: { text: 'Preparo uma surpresa para alguém' },
            a5: { text: 'Abraço meus entes queridos' },
          },
        },
        q10: {
          text: 'Seu lema?',
          answers: {
            a1: { text: 'Avançar para aventuras!' },
            a2: { text: 'Criar e inspirar!' },
            a3: { text: 'Ser um mistério' },
            a4: { text: 'Surpreender o mundo!' },
            a5: { text: 'Juntos somos fortes!' },
          },
        },
      },
    },
    fr: {
      title: 'Qui es-tu de Minecraft?',
      subtitle: 'Découvre quel mob ou personnage te ressemble le plus!',
      characters: {
        steve: {
          name: 'Steve',
          description: 'Tu es un vrai explorateur et pionnier! Les difficultés ne te font pas peur, tu es toujours prêt pour de nouvelles aventures et tu sais comment trouver une issue à toute situation.',
          traits: ['Courageux', 'Explorateur', 'Résilient', 'Ingénieux'],
          quote: 'Chaque nouveau jour est une nouvelle aventure!',
        },
        alex: {
          name: 'Alex',
          description: 'Tu es une personne créative avec une imagination riche! Tu construis des choses incroyables et transformes l\'ordinaire en extraordinaire.',
          traits: ['Créatif', 'Constructeur', 'Inventif', 'Optimiste'],
          quote: 'Il n\'y a pas de limites à l\'imagination!',
        },
        creeper: {
          name: 'Creeper',
          description: 'Tu es mystérieux et imprévisible! Parfois tu exploses d\'émotions, mais cela te rend unique.',
          traits: ['Mystérieux', 'Émotionnel', 'Imprévisible', 'Unique'],
          quote: 'Sssss... BOOM!',
        },
        enderman: {
          name: 'Enderman',
          description: 'Tu es calme et réfléchi! Tu préfères la solitude et les réflexions profondes.',
          traits: ['Calme', 'Réfléchi', 'Solitaire', 'Sage'],
          quote: 'Le silence est d\'or.',
        },
        wolf: {
          name: 'Loup',
          description: 'Tu es un ami fidèle et protecteur! Tu apprécies l\'amitié et es toujours prêt à aider.',
          traits: ['Fidèle', 'Amical', 'Protecteur', 'Dévoué'],
          quote: 'L\'amitié est tout!',
        },
      },
      questions: {
        q1: {
          text: 'Tu arrives dans un nouveau monde Minecraft. Que fais-tu en premier?',
          answers: {
            a1: { text: 'Je coupe des arbres et construis une maison' },
            a2: { text: 'J\'explore le territoire autour' },
            a3: { text: 'Je cherche un bel endroit pour une base' },
            a4: { text: 'J\'observe et étudie les mobs' },
            a5: { text: 'Je cherche un loup à apprivoiser' },
          },
        },
        q2: {
          text: 'Ton activité préférée le week-end?',
          answers: {
            a1: { text: 'Marcher et explorer de nouveaux endroits' },
            a2: { text: 'Dessiner, bricoler, créer' },
            a3: { text: 'Rester tranquillement seul à la maison' },
            a4: { text: 'Jouer avec des amis' },
            a5: { text: 'Organiser une fête surprise' },
          },
        },
        q3: {
          text: 'Comment réagis-tu aux problèmes?',
          answers: {
            a1: { text: 'Je les résous immédiatement et courageusement' },
            a2: { text: 'Je réfléchis et cherche la meilleure solution' },
            a3: { text: 'J\'évite les conflits' },
            a4: { text: 'Je demande de l\'aide à mes amis' },
            a5: { text: 'Je panique, mais ensuite je m\'en sors' },
          },
        },
        q4: {
          text: 'Quelle est ta couleur préférée?',
          answers: {
            a1: { text: 'Bleu' },
            a2: { text: 'Orange ou jaune' },
            a3: { text: 'Vert' },
            a4: { text: 'Violet ou noir' },
            a5: { text: 'Gris ou blanc' },
          },
        },
        q5: {
          text: 'Qu\'est-ce qui est plus important: les amis ou les aventures?',
          answers: {
            a1: { text: 'Les aventures - c\'est ma vie!' },
            a2: { text: 'Les amis, mais la créativité est aussi importante' },
            a3: { text: 'Je vais bien seul aussi' },
            a4: { text: 'Les amis - tout!' },
            a5: { text: 'J\'adore surprendre les gens' },
          },
        },
        q6: {
          text: 'Comment te comportes-tu dans une nouvelle compagnie?',
          answers: {
            a1: { text: 'Je rencontre tout le monde immédiatement' },
            a2: { text: 'Je montre mes talents' },
            a3: { text: 'Je reste à l\'écart et observe' },
            a4: { text: 'Je fais quelque chose d\'inhabituel' },
            a5: { text: 'Je trouve un ami et reste près de lui' },
          },
        },
        q7: {
          text: 'Ton super-pouvoir?',
          answers: {
            a1: { text: 'Résistance incroyable' },
            a2: { text: 'Imagination sans limites' },
            a3: { text: 'Téléportation' },
            a4: { text: 'Force explosive' },
            a5: { text: 'Fidélité et protection' },
          },
        },
        q8: {
          text: 'Qu\'est-ce qui te fait peur?',
          answers: {
            a1: { text: 'Rien! Je suis courageux!' },
            a2: { text: 'Routine ennuyeuse' },
            a3: { text: 'Quand on me regarde intensément' },
            a4: { text: 'L\'eau' },
            a5: { text: 'La solitude' },
          },
        },
        q9: {
          text: 'Comment te reposes-tu?',
          answers: {
            a1: { text: 'Je planifie le prochain voyage' },
            a2: { text: 'Je me consacre à mes passe-temps' },
            a3: { text: 'Je regarde par la fenêtre et réfléchis' },
            a4: { text: 'Je prépare une surprise pour quelqu\'un' },
            a5: { text: 'Je serre mes proches dans mes bras' },
          },
        },
        q10: {
          text: 'Ta devise?',
          answers: {
            a1: { text: 'En avant vers les aventures!' },
            a2: { text: 'Créer et inspirer!' },
            a3: { text: 'Être un mystère' },
            a4: { text: 'Surprendre le monde!' },
            a5: { text: 'Ensemble nous sommes forts!' },
          },
        },
      },
    },
    de: {
      title: 'Wer bist du aus Minecraft?',
      subtitle: 'Finde heraus, welcher Mob oder Charakter dir am nächsten ist!',
      characters: {
        steve: {
          name: 'Steve',
          description: 'Du bist ein wahrer Entdecker und Pionier! Schwierigkeiten schrecken dich nicht, du bist immer bereit für neue Abenteuer und weißt, wie du aus jeder Situation einen Ausweg findest.',
          traits: ['Mutig', 'Entdecker', 'Ausdauernd', 'Einfallsreich'],
          quote: 'Jeder neue Tag ist ein neues Abenteuer!',
        },
        alex: {
          name: 'Alex',
          description: 'Du bist eine kreative Person mit reicher Fantasie! Du baust unglaubliche Dinge und verwandelst Gewöhnliches in Außergewöhnliches.',
          traits: ['Kreativ', 'Baumeister', 'Erfinderisch', 'Optimist'],
          quote: 'Es gibt keine Grenzen für die Fantasie!',
        },
        creeper: {
          name: 'Creeper',
          description: 'Du bist geheimnisvoll und unberechenbar! Manchmal explodierst du vor Emotionen, aber das macht dich einzigartig.',
          traits: ['Geheimnisvoll', 'Emotional', 'Unberechenbar', 'Einzigartig'],
          quote: 'Sssss... BOOM!',
        },
        enderman: {
          name: 'Enderman',
          description: 'Du bist ruhig und nachdenklich! Du bevorzugst Einsamkeit und tiefe Reflexion.',
          traits: ['Ruhig', 'Nachdenklich', 'Einzelgänger', 'Weise'],
          quote: 'Schweigen ist Gold.',
        },
        wolf: {
          name: 'Wolf',
          description: 'Du bist ein treuer Freund und Beschützer! Du schätzt Freundschaft und bist immer bereit zu helfen.',
          traits: ['Treu', 'Freundlich', 'Beschützer', 'Hingebungsvoll'],
          quote: 'Freundschaft ist alles!',
        },
      },
      questions: {
        q1: {
          text: 'Du bist in eine neue Minecraft-Welt gekommen. Was tust du zuerst?',
          answers: {
            a1: { text: 'Bäume fällen und ein Haus bauen' },
            a2: { text: 'Die Umgebung erkunden' },
            a3: { text: 'Einen schönen Platz für eine Basis suchen' },
            a4: { text: 'Mobs beobachten und studieren' },
            a5: { text: 'Einen Wolf zum Zähmen suchen' },
          },
        },
        q2: {
          text: 'Deine Lieblingsbeschäftigung am Wochenende?',
          answers: {
            a1: { text: 'Spazieren gehen und neue Orte erkunden' },
            a2: { text: 'Zeichnen, basteln, kreativ sein' },
            a3: { text: 'Ruhig zu Hause allein sitzen' },
            a4: { text: 'Mit Freunden spielen' },
            a5: { text: 'Eine Überraschungsparty veranstalten' },
          },
        },
        q3: {
          text: 'Wie reagierst du auf Probleme?',
          answers: {
            a1: { text: 'Löse sie sofort und mutig' },
            a2: { text: 'Denke nach und finde die beste Lösung' },
            a3: { text: 'Vermeide Konflikte' },
            a4: { text: 'Bitte Freunde um Hilfe' },
            a5: { text: 'Gerate in Panik, aber komme dann zurecht' },
          },
        },
        q4: {
          text: 'Was ist deine Lieblingsfarbe?',
          answers: {
            a1: { text: 'Blau' },
            a2: { text: 'Orange oder Gelb' },
            a3: { text: 'Grün' },
            a4: { text: 'Lila oder Schwarz' },
            a5: { text: 'Grau oder Weiß' },
          },
        },
        q5: {
          text: 'Was ist wichtiger: Freunde oder Abenteuer?',
          answers: {
            a1: { text: 'Abenteuer - das ist mein Leben!' },
            a2: { text: 'Freunde, aber Kreativität ist auch wichtig' },
            a3: { text: 'Mir geht es auch allein gut' },
            a4: { text: 'Freunde - alles!' },
            a5: { text: 'Ich liebe es, Menschen zu überraschen' },
          },
        },
        q6: {
          text: 'Wie verhältst du dich in neuer Gesellschaft?',
          answers: {
            a1: { text: 'Lerne sofort alle kennen' },
            a2: { text: 'Zeige meine Talente' },
            a3: { text: 'Stehe abseits und beobachte' },
            a4: { text: 'Tue etwas Ungewöhnliches' },
            a5: { text: 'Finde einen Freund und bleibe in der Nähe' },
          },
        },
        q7: {
          text: 'Deine Superkraft?',
          answers: {
            a1: { text: 'Unglaubliche Ausdauer' },
            a2: { text: 'Grenzenlose Fantasie' },
            a3: { text: 'Teleportation' },
            a4: { text: 'Explosive Kraft' },
            a5: { text: 'Treue und Schutz' },
          },
        },
        q8: {
          text: 'Was macht dir Angst?',
          answers: {
            a1: { text: 'Nichts! Ich bin mutig!' },
            a2: { text: 'Langweilige Routine' },
            a3: { text: 'Wenn mich jemand intensiv ansieht' },
            a4: { text: 'Wasser' },
            a5: { text: 'Einsamkeit' },
          },
        },
        q9: {
          text: 'Wie entspannst du dich?',
          answers: {
            a1: { text: 'Plane die nächste Reise' },
            a2: { text: 'Beschäftige mich mit Hobbys' },
            a3: { text: 'Schaue aus dem Fenster und denke' },
            a4: { text: 'Bereite eine Überraschung für jemanden vor' },
            a5: { text: 'Umarme meine Liebsten' },
          },
        },
        q10: {
          text: 'Dein Motto?',
          answers: {
            a1: { text: 'Vorwärts zu Abenteuern!' },
            a2: { text: 'Erschaffe und inspiriere!' },
            a3: { text: 'Sei ein Rätsel' },
            a4: { text: 'Überrasche die Welt!' },
            a5: { text: 'Gemeinsam sind wir stark!' },
          },
        },
      },
    },
  },
  // Добавлю остальные квизы позже
  disney: {
    ru: {
      title: 'Какая ты принцесса Disney?',
      subtitle: 'Узнай какая героиня тебе ближе!',
      characters: {
        elsa: {
          name: 'Эльза',
          description: 'Ты сильная и независимая! Иногда тебе сложно открыться людям, но внутри тебя — невероятная сила и доброе сердце.',
          traits: ['Сильная', 'Независимая', 'Волшебная', 'Защитница'],
          quote: 'Отпусти и забудь!',
        },
        rapunzel: {
          name: 'Рапунцель',
          description: 'Ты любопытная и творческая! Мечтаешь о приключениях и готова исследовать мир с открытым сердцем.',
          traits: ['Любопытная', 'Творческая', 'Весёлая', 'Мечтательница'],
          quote: 'Когда же сбудется мечта?',
        },
        moana: {
          name: 'Моана',
          description: 'Ты смелая и решительная! Слушаешь своё сердце и не боишься плыть против течения ради своей мечты.',
          traits: ['Смелая', 'Лидер', 'Упорная', 'Свободолюбивая'],
          quote: 'Я — Моана из Мотунуи!',
        },
        belle: {
          name: 'Белль',
          description: 'Ты умная и мечтательная! Любишь книги и видишь красоту там, где другие не замечают.',
          traits: ['Умная', 'Добрая', 'Мечтательная', 'Храбрая'],
          quote: 'Я хочу приключений!',
        },
        mulan: {
          name: 'Мулан',
          description: 'Ты храбрая и решительная! Готова на всё ради семьи и делаешь то, что правильно, даже если страшно.',
          traits: ['Храбрая', 'Решительная', 'Верная', 'Сильная'],
          quote: 'Я сражаюсь за семью!',
        },
      },
      questions: {},
    },
    en: {
      title: 'Which Disney Princess are you?',
      subtitle: 'Find out which heroine is closest to you!',
      characters: {
        elsa: {
          name: 'Elsa',
          description: 'You are strong and independent! Sometimes it\'s hard for you to open up to people, but inside you have incredible strength and a kind heart.',
          traits: ['Strong', 'Independent', 'Magical', 'Protector'],
          quote: 'Let it go!',
        },
        rapunzel: {
          name: 'Rapunzel',
          description: 'You are curious and creative! You dream of adventures and are ready to explore the world with an open heart.',
          traits: ['Curious', 'Creative', 'Cheerful', 'Dreamer'],
          quote: 'When will my life begin?',
        },
        moana: {
          name: 'Moana',
          description: 'You are brave and determined! You listen to your heart and are not afraid to go against the current for your dream.',
          traits: ['Brave', 'Leader', 'Persistent', 'Free-spirited'],
          quote: 'I am Moana of Motunui!',
        },
        belle: {
          name: 'Belle',
          description: 'You are smart and dreamy! You love books and see beauty where others don\'t notice.',
          traits: ['Smart', 'Kind', 'Dreamy', 'Brave'],
          quote: 'I want adventure!',
        },
        mulan: {
          name: 'Mulan',
          description: 'You are brave and determined! Ready to do anything for your family and do what\'s right, even if it\'s scary.',
          traits: ['Brave', 'Determined', 'Loyal', 'Strong'],
          quote: 'I fight for my family!',
        },
      },
      questions: {
        q1: {
          text: 'How do you spend your free time?',
          answers: {
            a1: { text: 'Alone, doing what I love' },
            a2: { text: 'Drawing, singing, creating!' },
            a3: { text: 'Exploring new places' },
            a4: { text: 'Reading books' },
            a5: { text: 'Training and getting stronger' },
          },
        },
        q2: {
          text: 'What do you dream about?',
          answers: {
            a1: { text: 'Freedom to be myself' },
            a2: { text: 'Seeing lights in the sky' },
            a3: { text: 'Traveling beyond the horizon' },
            a4: { text: 'A great adventure' },
            a5: { text: 'Making my family proud' },
          },
        },
        q3: {
          text: 'How do you deal with fears?',
          answers: {
            a1: { text: 'Accept myself as I am' },
            a2: { text: 'Sing a song and smile' },
            a3: { text: 'Move forward bravely' },
            a4: { text: 'Seek understanding and knowledge' },
            a5: { text: 'Act despite fear' },
          },
        },
        q4: {
          text: 'What matters most to you?',
          answers: {
            a1: { text: 'Protecting those I love' },
            a2: { text: 'Fulfilling my dream' },
            a3: { text: 'Finding my calling' },
            a4: { text: 'Finding true love' },
            a5: { text: 'Honor and family' },
          },
        },
        q5: {
          text: 'What is your favorite season?',
          answers: {
            a1: { text: 'Winter - snow and magic' },
            a2: { text: 'Spring - everything blooms!' },
            a3: { text: 'Summer - sun and sea' },
            a4: { text: 'Autumn - cozy with a book' },
            a5: { text: 'I like them all' },
          },
        },
        q6: {
          text: 'How do your friends describe you?',
          answers: {
            a1: { text: 'Mysterious and special' },
            a2: { text: 'Fun and creative' },
            a3: { text: 'Brave and persistent' },
            a4: { text: 'Smart and dreamy' },
            a5: { text: 'Loyal and determined' },
          },
        },
        q7: {
          text: 'Your ideal scene for a song?',
          answers: {
            a1: { text: 'On top of an icy mountain' },
            a2: { text: 'In my room with dreams' },
            a3: { text: 'On the ocean shore' },
            a4: { text: 'In a field among flowers' },
            a5: { text: 'Preparing for an important task' },
          },
        },
        q8: {
          text: 'Which pet is closer to you?',
          answers: {
            a1: { text: 'Snowman (unusual friend)' },
            a2: { text: 'Chameleon (cute and funny)' },
            a3: { text: 'Rooster or pig (loyal friends)' },
            a4: { text: 'Horse (noble)' },
            a5: { text: 'Dragon (protector)' },
          },
        },
        q9: {
          text: 'What would you do if you saw injustice?',
          answers: {
            a1: { text: 'Use my power to protect' },
            a2: { text: 'Try to negotiate' },
            a3: { text: 'Take the situation into my own hands' },
            a4: { text: 'Try to understand the cause' },
            a5: { text: 'Enter the fight!' },
          },
        },
        q10: {
          text: 'Your motto?',
          answers: {
            a1: { text: 'Be yourself, the rest will follow' },
            a2: { text: 'Dreams come true!' },
            a3: { text: 'Follow your heart' },
            a4: { text: 'Beauty inside matters more' },
            a5: { text: 'Courage is acting despite fear' },
          },
        },
      },
    },
    es: {
      title: '¿Qué princesa de Disney eres?',
      subtitle: '¡Descubre qué heroína está más cerca de ti!',
      characters: {
        elsa: {
          name: 'Elsa',
          description: '¡Eres fuerte e independiente! A veces te cuesta abrirte a las personas, pero dentro de ti hay una fuerza increíble y un corazón bondadoso.',
          traits: ['Fuerte', 'Independiente', 'Mágica', 'Protectora'],
          quote: '¡Déjalo ir!',
        },
        rapunzel: {
          name: 'Rapunzel',
          description: '¡Eres curiosa y creativa! Sueñas con aventuras y estás lista para explorar el mundo con el corazón abierto.',
          traits: ['Curiosa', 'Creativa', 'Alegre', 'Soñadora'],
          quote: '¿Cuándo comenzará mi vida?',
        },
        moana: {
          name: 'Moana',
          description: '¡Eres valiente y decidida! Escuchas tu corazón y no tienes miedo de ir contra la corriente por tu sueño.',
          traits: ['Valiente', 'Líder', 'Persistente', 'Libre'],
          quote: '¡Soy Moana de Motunui!',
        },
        belle: {
          name: 'Bella',
          description: '¡Eres inteligente y soñadora! Amas los libros y ves la belleza donde otros no la notan.',
          traits: ['Inteligente', 'Amable', 'Soñadora', 'Valiente'],
          quote: '¡Quiero aventuras!',
        },
        mulan: {
          name: 'Mulán',
          description: '¡Eres valiente y decidida! Lista para hacer cualquier cosa por tu familia y hacer lo correcto, incluso si da miedo.',
          traits: ['Valiente', 'Decidida', 'Leal', 'Fuerte'],
          quote: '¡Lucho por mi familia!',
        },
      },
      questions: {
        q1: {
          text: '¿Cómo pasas tu tiempo libre?',
          answers: {
            a1: { text: 'Solo, haciendo lo que amo' },
            a2: { text: '¡Dibujando, cantando, creando!' },
            a3: { text: 'Explorando nuevos lugares' },
            a4: { text: 'Leyendo libros' },
            a5: { text: 'Entrenando y volviéndome más fuerte' },
          },
        },
        q2: {
          text: '¿Sobre qué sueñas?',
          answers: {
            a1: { text: 'Libertad para ser yo mismo' },
            a2: { text: 'Ver luces en el cielo' },
            a3: { text: 'Viajar más allá del horizonte' },
            a4: { text: 'Una gran aventura' },
            a5: { text: 'Hacer que mi familia esté orgullosa' },
          },
        },
        q3: {
          text: '¿Cómo lidias con los miedos?',
          answers: {
            a1: { text: 'Me acepto tal como soy' },
            a2: { text: 'Canto una canción y sonrío' },
            a3: { text: 'Avanzo con valentía' },
            a4: { text: 'Busco comprensión y conocimiento' },
            a5: { text: 'Actúo a pesar del miedo' },
          },
        },
        q4: {
          text: '¿Qué es lo más importante para ti?',
          answers: {
            a1: { text: 'Proteger a los que amo' },
            a2: { text: 'Cumplir mi sueño' },
            a3: { text: 'Encontrar mi vocación' },
            a4: { text: 'Encontrar el amor verdadero' },
            a5: { text: 'Honor y familia' },
          },
        },
        q5: {
          text: '¿Cuál es tu estación favorita?',
          answers: {
            a1: { text: 'Invierno - nieve y magia' },
            a2: { text: 'Primavera - ¡todo florece!' },
            a3: { text: 'Verano - sol y mar' },
            a4: { text: 'Otoño - acogedor con un libro' },
            a5: { text: 'Me gustan todas' },
          },
        },
        q6: {
          text: '¿Cómo te describen tus amigos?',
          answers: {
            a1: { text: 'Misteriosa y especial' },
            a2: { text: 'Divertida y creativa' },
            a3: { text: 'Valiente y persistente' },
            a4: { text: 'Inteligente y soñadora' },
            a5: { text: 'Leal y decidida' },
          },
        },
        q7: {
          text: '¿Tu escena ideal para una canción?',
          answers: {
            a1: { text: 'En la cima de una montaña helada' },
            a2: { text: 'En mi habitación con sueños' },
            a3: { text: 'En la orilla del océano' },
            a4: { text: 'En un campo entre flores' },
            a5: { text: 'Preparándome para una tarea importante' },
          },
        },
        q8: {
          text: '¿Qué mascota está más cerca de ti?',
          answers: {
            a1: { text: 'Muñeco de nieve (amigo inusual)' },
            a2: { text: 'Camaleón (lindo y divertido)' },
            a3: { text: 'Gallo o cerdo (amigos leales)' },
            a4: { text: 'Caballo (noble)' },
            a5: { text: 'Dragón (protector)' },
          },
        },
        q9: {
          text: '¿Qué harías si vieras injusticia?',
          answers: {
            a1: { text: 'Usar mi poder para proteger' },
            a2: { text: 'Intentar negociar' },
            a3: { text: 'Tomar la situación en mis propias manos' },
            a4: { text: 'Intentar entender la causa' },
            a5: { text: '¡Entrar en la lucha!' },
          },
        },
        q10: {
          text: '¿Tu lema?',
          answers: {
            a1: { text: 'Sé tú mismo, lo demás seguirá' },
            a2: { text: '¡Los sueños se hacen realidad!' },
            a3: { text: 'Sigue tu corazón' },
            a4: { text: 'La belleza interior importa más' },
            a5: { text: 'El coraje es actuar a pesar del miedo' },
          },
        },
      },
    },
    pt: {
      title: 'Qual princesa da Disney você é?',
      subtitle: 'Descubra qual heroína está mais próxima de você!',
      characters: {
        elsa: {
          name: 'Elsa',
          description: 'Você é forte e independente! Às vezes é difícil se abrir para as pessoas, mas dentro de você há uma força incrível e um coração bondoso.',
          traits: ['Forte', 'Independente', 'Mágica', 'Protetora'],
          quote: 'Deixe ir!',
        },
        rapunzel: {
          name: 'Rapunzel',
          description: 'Você é curiosa e criativa! Sonha com aventuras e está pronta para explorar o mundo com o coração aberto.',
          traits: ['Curiosa', 'Criativa', 'Alegre', 'Sonhadora'],
          quote: 'Quando minha vida vai começar?',
        },
        moana: {
          name: 'Moana',
          description: 'Você é corajosa e determinada! Escuta seu coração e não tem medo de ir contra a corrente por seu sonho.',
          traits: ['Corajosa', 'Líder', 'Persistente', 'Livre'],
          quote: 'Eu sou Moana de Motunui!',
        },
        belle: {
          name: 'Bela',
          description: 'Você é inteligente e sonhadora! Ama livros e vê beleza onde outros não notam.',
          traits: ['Inteligente', 'Gentil', 'Sonhadora', 'Corajosa'],
          quote: 'Eu quero aventuras!',
        },
        mulan: {
          name: 'Mulan',
          description: 'Você é corajosa e determinada! Pronta para fazer qualquer coisa por sua família e fazer o que é certo, mesmo que seja assustador.',
          traits: ['Corajosa', 'Determinada', 'Leal', 'Forte'],
          quote: 'Eu luto pela minha família!',
        },
      },
      questions: {
        q1: {
          text: 'Como você passa seu tempo livre?',
          answers: {
            a1: { text: 'Sozinha, fazendo o que amo' },
            a2: { text: 'Desenhando, cantando, criando!' },
            a3: { text: 'Explorando novos lugares' },
            a4: { text: 'Lendo livros' },
            a5: { text: 'Treinando e ficando mais forte' },
          },
        },
        q2: {
          text: 'Sobre o que você sonha?',
          answers: {
            a1: { text: 'Liberdade para ser eu mesma' },
            a2: { text: 'Ver luzes no céu' },
            a3: { text: 'Viajar além do horizonte' },
            a4: { text: 'Uma grande aventura' },
            a5: { text: 'Fazer minha família orgulhosa' },
          },
        },
        q3: {
          text: 'Como você lida com medos?',
          answers: {
            a1: { text: 'Me aceito como sou' },
            a2: { text: 'Canto uma música e sorrio' },
            a3: { text: 'Avanço com coragem' },
            a4: { text: 'Busco compreensão e conhecimento' },
            a5: { text: 'Ajo apesar do medo' },
          },
        },
        q4: {
          text: 'O que é mais importante para você?',
          answers: {
            a1: { text: 'Proteger aqueles que amo' },
            a2: { text: 'Realizar meu sonho' },
            a3: { text: 'Encontrar minha vocação' },
            a4: { text: 'Encontrar o amor verdadeiro' },
            a5: { text: 'Honra e família' },
          },
        },
        q5: {
          text: 'Qual é sua estação favorita?',
          answers: {
            a1: { text: 'Inverno - neve e magia' },
            a2: { text: 'Primavera - tudo floresce!' },
            a3: { text: 'Verão - sol e mar' },
            a4: { text: 'Outono - aconchegante com um livro' },
            a5: { text: 'Gosto de todas' },
          },
        },
        q6: {
          text: 'Como seus amigos te descrevem?',
          answers: {
            a1: { text: 'Misteriosa e especial' },
            a2: { text: 'Divertida e criativa' },
            a3: { text: 'Corajosa e persistente' },
            a4: { text: 'Inteligente e sonhadora' },
            a5: { text: 'Leal e determinada' },
          },
        },
        q7: {
          text: 'Sua cena ideal para uma música?',
          answers: {
            a1: { text: 'No topo de uma montanha gelada' },
            a2: { text: 'No meu quarto com sonhos' },
            a3: { text: 'Na costa do oceano' },
            a4: { text: 'Em um campo entre flores' },
            a5: { text: 'Preparando para uma tarefa importante' },
          },
        },
        q8: {
          text: 'Qual animal de estimação está mais próximo de você?',
          answers: {
            a1: { text: 'Boneco de neve (amigo incomum)' },
            a2: { text: 'Camaleão (fofo e engraçado)' },
            a3: { text: 'Galo ou porco (amigos leais)' },
            a4: { text: 'Cavalo (nobre)' },
            a5: { text: 'Dragão (protetor)' },
          },
        },
        q9: {
          text: 'O que você faria se visse injustiça?',
          answers: {
            a1: { text: 'Usar meu poder para proteger' },
            a2: { text: 'Tentar negociar' },
            a3: { text: 'Tomar a situação em minhas próprias mãos' },
            a4: { text: 'Tentar entender a causa' },
            a5: { text: 'Entrar na luta!' },
          },
        },
        q10: {
          text: 'Seu lema?',
          answers: {
            a1: { text: 'Seja você mesma, o resto seguirá' },
            a2: { text: 'Sonhos se realizam!' },
            a3: { text: 'Siga seu coração' },
            a4: { text: 'A beleza interior importa mais' },
            a5: { text: 'Coragem é agir apesar do medo' },
          },
        },
      },
    },
    fr: {
      title: 'Quelle princesse Disney es-tu?',
      subtitle: 'Découvre quelle héroïne te ressemble le plus!',
      characters: {
        elsa: {
          name: 'Elsa',
          description: 'Tu es forte et indépendante! Parfois il est difficile de s\'ouvrir aux gens, mais en toi il y a une force incroyable et un cœur bon.',
          traits: ['Forte', 'Indépendante', 'Magique', 'Protectrice'],
          quote: 'Libérée, délivrée!',
        },
        rapunzel: {
          name: 'Raiponce',
          description: 'Tu es curieuse et créative! Tu rêves d\'aventures et es prête à explorer le monde avec un cœur ouvert.',
          traits: ['Curieuse', 'Créative', 'Joyeuse', 'Rêveuse'],
          quote: 'Quand ma vie commencera-t-elle?',
        },
        moana: {
          name: 'Moana',
          description: 'Tu es courageuse et déterminée! Tu écoutes ton cœur et n\'as pas peur d\'aller à contre-courant pour ton rêve.',
          traits: ['Courageuse', 'Leader', 'Persistante', 'Libre'],
          quote: 'Je suis Moana de Motunui!',
        },
        belle: {
          name: 'Belle',
          description: 'Tu es intelligente et rêveuse! Tu aimes les livres et vois la beauté là où les autres ne la remarquent pas.',
          traits: ['Intelligente', 'Gentille', 'Rêveuse', 'Courageuse'],
          quote: 'Je veux de l\'aventure!',
        },
        mulan: {
          name: 'Mulan',
          description: 'Tu es courageuse et déterminée! Prête à tout faire pour ta famille et à faire ce qui est juste, même si c\'est effrayant.',
          traits: ['Courageuse', 'Déterminée', 'Loyale', 'Forte'],
          quote: 'Je me bats pour ma famille!',
        },
      },
      questions: {
        q1: {
          text: 'Comment passes-tu ton temps libre?',
          answers: {
            a1: { text: 'Seule, en faisant ce que j\'aime' },
            a2: { text: 'Dessiner, chanter, créer!' },
            a3: { text: 'Explorer de nouveaux endroits' },
            a4: { text: 'Lire des livres' },
            a5: { text: 'M\'entraîner et devenir plus forte' },
          },
        },
        q2: {
          text: 'De quoi rêves-tu?',
          answers: {
            a1: { text: 'Liberté d\'être moi-même' },
            a2: { text: 'Voir des lumières dans le ciel' },
            a3: { text: 'Voyager au-delà de l\'horizon' },
            a4: { text: 'Une grande aventure' },
            a5: { text: 'Rendre ma famille fière' },
          },
        },
        q3: {
          text: 'Comment gères-tu les peurs?',
          answers: {
            a1: { text: 'Je m\'accepte comme je suis' },
            a2: { text: 'Je chante une chanson et souris' },
            a3: { text: 'J\'avance courageusement' },
            a4: { text: 'Je cherche compréhension et connaissance' },
            a5: { text: 'J\'agis malgré la peur' },
          },
        },
        q4: {
          text: 'Qu\'est-ce qui compte le plus pour toi?',
          answers: {
            a1: { text: 'Protéger ceux que j\'aime' },
            a2: { text: 'Réaliser mon rêve' },
            a3: { text: 'Trouver ma vocation' },
            a4: { text: 'Trouver le vrai amour' },
            a5: { text: 'Honneur et famille' },
          },
        },
        q5: {
          text: 'Quelle est ta saison préférée?',
          answers: {
            a1: { text: 'Hiver - neige et magie' },
            a2: { text: 'Printemps - tout fleurit!' },
            a3: { text: 'Été - soleil et mer' },
            a4: { text: 'Automne - confortable avec un livre' },
            a5: { text: 'Je les aime toutes' },
          },
        },
        q6: {
          text: 'Comment tes amis te décrivent-ils?',
          answers: {
            a1: { text: 'Mystérieuse et spéciale' },
            a2: { text: 'Amusante et créative' },
            a3: { text: 'Courageuse et persistante' },
            a4: { text: 'Intelligente et rêveuse' },
            a5: { text: 'Loyale et déterminée' },
          },
        },
        q7: {
          text: 'Ta scène idéale pour une chanson?',
          answers: {
            a1: { text: 'Au sommet d\'une montagne glacée' },
            a2: { text: 'Dans ma chambre avec des rêves' },
            a3: { text: 'Sur le rivage de l\'océan' },
            a4: { text: 'Dans un champ parmi les fleurs' },
            a5: { text: 'Préparer une tâche importante' },
          },
        },
        q8: {
          text: 'Quel animal de compagnie est plus proche de toi?',
          answers: {
            a1: { text: 'Bonhomme de neige (ami inhabituel)' },
            a2: { text: 'Caméléon (mignon et drôle)' },
            a3: { text: 'Coq ou cochon (amis loyaux)' },
            a4: { text: 'Cheval (noble)' },
            a5: { text: 'Dragon (protecteur)' },
          },
        },
        q9: {
          text: 'Que ferais-tu si tu voyais une injustice?',
          answers: {
            a1: { text: 'Utiliser mon pouvoir pour protéger' },
            a2: { text: 'Essayer de négocier' },
            a3: { text: 'Prendre la situation en main' },
            a4: { text: 'Essayer de comprendre la cause' },
            a5: { text: 'Entrer dans le combat!' },
          },
        },
        q10: {
          text: 'Ta devise?',
          answers: {
            a1: { text: 'Sois toi-même, le reste suivra' },
            a2: { text: 'Les rêves se réalisent!' },
            a3: { text: 'Suis ton cœur' },
            a4: { text: 'La beauté intérieure compte plus' },
            a5: { text: 'Le courage c\'est agir malgré la peur' },
          },
        },
      },
    },
    de: {
      title: 'Welche Disney-Prinzessin bist du?',
      subtitle: 'Finde heraus, welche Heldin dir am nächsten ist!',
      characters: {
        elsa: {
          name: 'Elsa',
          description: 'Du bist stark und unabhängig! Manchmal fällt es dir schwer, dich Menschen zu öffnen, aber in dir steckt unglaubliche Stärke und ein gutes Herz.',
          traits: ['Stark', 'Unabhängig', 'Magisch', 'Beschützerin'],
          quote: 'Lass es los!',
        },
        rapunzel: {
          name: 'Rapunzel',
          description: 'Du bist neugierig und kreativ! Du träumst von Abenteuern und bist bereit, die Welt mit offenem Herzen zu erkunden.',
          traits: ['Neugierig', 'Kreativ', 'Fröhlich', 'Träumerin'],
          quote: 'Wann beginnt mein Leben?',
        },
        moana: {
          name: 'Moana',
          description: 'Du bist mutig und entschlossen! Du hörst auf dein Herz und hast keine Angst, gegen den Strom zu schwimmen, um deinen Traum zu verwirklichen.',
          traits: ['Mutig', 'Führerin', 'Beharrlich', 'Freiheitsliebend'],
          quote: 'Ich bin Moana von Motunui!',
        },
        belle: {
          name: 'Belle',
          description: 'Du bist klug und verträumt! Du liebst Bücher und siehst Schönheit, wo andere sie nicht bemerken.',
          traits: ['Klug', 'Freundlich', 'Verträumt', 'Mutig'],
          quote: 'Ich will Abenteuer!',
        },
        mulan: {
          name: 'Mulan',
          description: 'Du bist mutig und entschlossen! Bereit, alles für deine Familie zu tun und das Richtige zu tun, auch wenn es beängstigend ist.',
          traits: ['Mutig', 'Entschlossen', 'Loyal', 'Stark'],
          quote: 'Ich kämpfe für meine Familie!',
        },
      },
      questions: {
        q1: {
          text: 'Wie verbringst du deine Freizeit?',
          answers: {
            a1: { text: 'Allein, mache was ich liebe' },
            a2: { text: 'Zeichnen, singen, kreativ sein!' },
            a3: { text: 'Neue Orte erkunden' },
            a4: { text: 'Bücher lesen' },
            a5: { text: 'Trainieren und stärker werden' },
          },
        },
        q2: {
          text: 'Wovon träumst du?',
          answers: {
            a1: { text: 'Von der Freiheit, ich selbst zu sein' },
            a2: { text: 'Lichter am Himmel sehen' },
            a3: { text: 'Reisen über den Horizont hinaus' },
            a4: { text: 'Ein großes Abenteuer' },
            a5: { text: 'Meine Familie stolz machen' },
          },
        },
        q3: {
          text: 'Wie gehst du mit Ängsten um?',
          answers: {
            a1: { text: 'Akzeptiere mich so wie ich bin' },
            a2: { text: 'Singe ein Lied und lächle' },
            a3: { text: 'Gehe mutig vorwärts' },
            a4: { text: 'Suche Verständnis und Wissen' },
            a5: { text: 'Handle trotz Angst' },
          },
        },
        q4: {
          text: 'Was ist dir am wichtigsten?',
          answers: {
            a1: { text: 'Die zu schützen, die ich liebe' },
            a2: { text: 'Meinen Traum erfüllen' },
            a3: { text: 'Meine Berufung finden' },
            a4: { text: 'Wahre Liebe finden' },
            a5: { text: 'Ehre und Familie' },
          },
        },
        q5: {
          text: 'Was ist deine Lieblingsjahreszeit?',
          answers: {
            a1: { text: 'Winter - Schnee und Magie' },
            a2: { text: 'Frühling - alles blüht!' },
            a3: { text: 'Sommer - Sonne und Meer' },
            a4: { text: 'Herbst - gemütlich mit einem Buch' },
            a5: { text: 'Ich mag sie alle' },
          },
        },
        q6: {
          text: 'Wie beschreiben dich deine Freunde?',
          answers: {
            a1: { text: 'Geheimnisvoll und besonders' },
            a2: { text: 'Lustig und kreativ' },
            a3: { text: 'Mutig und beharrlich' },
            a4: { text: 'Klug und verträumt' },
            a5: { text: 'Loyal und entschlossen' },
          },
        },
        q7: {
          text: 'Deine ideale Szene für ein Lied?',
          answers: {
            a1: { text: 'Auf einem eisigen Berggipfel' },
            a2: { text: 'In meinem Zimmer mit Träumen' },
            a3: { text: 'Am Ozeanstrand' },
            a4: { text: 'Auf einem Feld zwischen Blumen' },
            a5: { text: 'Vorbereitung auf eine wichtige Aufgabe' },
          },
        },
        q8: {
          text: 'Welches Haustier ist dir näher?',
          answers: {
            a1: { text: 'Schneemann (ungewöhnlicher Freund)' },
            a2: { text: 'Chamäleon (süß und lustig)' },
            a3: { text: 'Hahn oder Schwein (treue Freunde)' },
            a4: { text: 'Pferd (edel)' },
            a5: { text: 'Drache (Beschützer)' },
          },
        },
        q9: {
          text: 'Was würdest du tun, wenn du Ungerechtigkeit siehst?',
          answers: {
            a1: { text: 'Meine Kraft zum Schutz nutzen' },
            a2: { text: 'Versuchen zu verhandeln' },
            a3: { text: 'Die Situation selbst in die Hand nehmen' },
            a4: { text: 'Versuchen, die Ursache zu verstehen' },
            a5: { text: 'In den Kampf eintreten!' },
          },
        },
        q10: {
          text: 'Dein Motto?',
          answers: {
            a1: { text: 'Sei du selbst, der Rest wird folgen' },
            a2: { text: 'Träume werden wahr!' },
            a3: { text: 'Folge deinem Herzen' },
            a4: { text: 'Schönheit von innen ist wichtiger' },
            a5: { text: 'Mut ist Handeln trotz Angst' },
          },
        },
      },
    },
  },
  roblox: {
    ru: {
      title: 'Кто ты из Roblox?',
      subtitle: 'Узнай свой игровой архетип!',
      characters: {
        builderman: {
          name: 'Builderman',
          description: 'Ты прирождённый создатель и лидер! Любишь строить, управлять и вдохновлять других на великие дела.',
          traits: ['Создатель', 'Лидер', 'Визионер', 'Трудолюбивый'],
          quote: 'Построй мир своей мечты!',
        },
        noob: {
          name: 'Noob',
          description: 'Ты весёлый и беззаботный! Не боишься пробовать новое и ошибаться. Твой оптимизм заражает всех вокруг.',
          traits: ['Весёлый', 'Беззаботный', 'Открытый', 'Оптимист'],
          quote: 'Главное — веселиться!',
        },
        bacon: {
          name: 'Bacon Hair',
          description: 'Ты простой и дружелюбный! Легко находишь общий язык с каждым и ценишь простые радости.',
          traits: ['Дружелюбный', 'Простой', 'Добрый', 'Общительный'],
          quote: 'Друг — это лучшее, что есть!',
        },
        guest: {
          name: 'Guest',
          description: 'Ты загадочный наблюдатель! Предпочитаешь оставаться в тени, но видишь и замечаешь всё.',
          traits: ['Загадочный', 'Наблюдатель', 'Тихий', 'Внимательный'],
          quote: 'Молчание — золото.',
        },
        pro: {
          name: 'Pro Player',
          description: 'Ты целеустремлённый профессионал! Всегда стремишься к победе и совершенству во всём.',
          traits: ['Целеустремлённый', 'Профи', 'Конкурентный', 'Упорный'],
          quote: 'Победа — это образ жизни!',
        },
      },
      questions: {},
    },
    en: {
      title: 'Who are you from Roblox?',
      subtitle: 'Find out your gaming archetype!',
      characters: {
        builderman: {
          name: 'Builderman',
          description: 'You are a born creator and leader! You love to build, manage and inspire others to do great things.',
          traits: ['Creator', 'Leader', 'Visionary', 'Hardworking'],
          quote: 'Build the world of your dreams!',
        },
        noob: {
          name: 'Noob',
          description: 'You are fun and carefree! Not afraid to try new things and make mistakes. Your optimism is contagious.',
          traits: ['Fun', 'Carefree', 'Open', 'Optimist'],
          quote: 'The main thing is to have fun!',
        },
        bacon: {
          name: 'Bacon Hair',
          description: 'You are simple and friendly! Easily find common ground with everyone and appreciate simple joys.',
          traits: ['Friendly', 'Simple', 'Kind', 'Sociable'],
          quote: 'A friend is the best thing there is!',
        },
        guest: {
          name: 'Guest',
          description: 'You are a mysterious observer! Prefer to stay in the shadows, but see and notice everything.',
          traits: ['Mysterious', 'Observer', 'Quiet', 'Attentive'],
          quote: 'Silence is golden.',
        },
        pro: {
          name: 'Pro Player',
          description: 'You are a driven professional! Always strive for victory and perfection in everything.',
          traits: ['Driven', 'Pro', 'Competitive', 'Persistent'],
          quote: 'Victory is a way of life!',
        },
      },
      questions: {
        q1: {
          text: 'You enter a new game on Roblox. What do you do?',
          answers: {
            a1: { text: 'Study how everything works, want to create my own' },
            a2: { text: 'Run everywhere, press all buttons' },
            a3: { text: 'Look for other players to chat' },
            a4: { text: 'Watch how others play' },
            a5: { text: 'Go straight to complete tasks' },
          },
        },
        q2: {
          text: 'What is your favorite type of game?',
          answers: {
            a1: { text: 'Creative - build and create' },
            a2: { text: 'Fun and chaotic' },
            a3: { text: 'Role-playing - with communication' },
            a4: { text: 'Simulators - observe and study' },
            a5: { text: 'Competitive - win!' },
          },
        },
        q3: {
          text: 'You got Robux! What will you spend it on?',
          answers: {
            a1: { text: 'On tools for creating' },
            a2: { text: 'On something cool and funny' },
            a3: { text: 'On gifts for friends' },
            a4: { text: 'Save for now, think about it' },
            a5: { text: 'On the best equipment' },
          },
        },
        q4: {
          text: 'How do you treat newcomers?',
          answers: {
            a1: { text: 'Can teach them to create' },
            a2: { text: 'We will have fun together!' },
            a3: { text: 'Help them get started' },
            a4: { text: 'Watch from afar' },
            a5: { text: 'Show them how to win' },
          },
        },
        q5: {
          text: 'What do you like most about games?',
          answers: {
            a1: { text: 'Creating something of my own' },
            a2: { text: 'Laughing and having fun' },
            a3: { text: 'Chatting with friends' },
            a4: { text: 'Studying mechanics' },
            a5: { text: 'Winning and being the best' },
          },
        },
        q6: {
          text: 'You lost in a game. Your reaction?',
          answers: {
            a1: { text: 'Build something to distract myself' },
            a2: { text: 'Laugh and play again' },
            a3: { text: 'Chat with friends' },
            a4: { text: 'Analyze mistakes' },
            a5: { text: 'Train until victory' },
          },
        },
        q7: {
          text: 'Perfect evening for you?',
          answers: {
            a1: { text: 'Work on my project' },
            a2: { text: 'Play anything, main thing is fun' },
            a3: { text: 'Spend time with friends' },
            a4: { text: 'Sit quietly alone' },
            a5: { text: 'Tournament or competition' },
          },
        },
        q8: {
          text: 'Which avatar do you like more?',
          answers: {
            a1: { text: 'Stylish and unique' },
            a2: { text: 'Funny and bright' },
            a3: { text: 'Simple and friendly' },
            a4: { text: 'Inconspicuous, ordinary' },
            a5: { text: 'Cool and intimidating' },
          },
        },
        q9: {
          text: 'What do you want to leave behind in the game?',
          answers: {
            a1: { text: 'A great creation' },
            a2: { text: 'Fun memories' },
            a3: { text: 'Many friends' },
            a4: { text: 'Nothing, I\'m just an observer' },
            a5: { text: 'Records and achievements' },
          },
        },
        q10: {
          text: 'Your motto in games?',
          answers: {
            a1: { text: 'Create your future!' },
            a2: { text: 'Have fun to the max!' },
            a3: { text: 'Friends are everything!' },
            a4: { text: 'Observe and learn' },
            a5: { text: 'Only victory!' },
          },
        },
      },
    },
    es: {
      title: '¿Quién eres de Roblox?',
      subtitle: '¡Descubre tu arquetipo de juego!',
      characters: {
        builderman: {
          name: 'Builderman',
          description: '¡Eres un creador y líder nato! Te encanta construir, gestionar e inspirar a otros a hacer grandes cosas.',
          traits: ['Creador', 'Líder', 'Visionario', 'Trabajador'],
          quote: '¡Construye el mundo de tus sueños!',
        },
        noob: {
          name: 'Noob',
          description: '¡Eres divertido y despreocupado! No tienes miedo de probar cosas nuevas y cometer errores. Tu optimismo es contagioso.',
          traits: ['Divertido', 'Despreocupado', 'Abierto', 'Optimista'],
          quote: '¡Lo principal es divertirse!',
        },
        bacon: {
          name: 'Bacon Hair',
          description: '¡Eres simple y amigable! Encuentras fácilmente terreno común con todos y aprecias las alegrías simples.',
          traits: ['Amigable', 'Simple', 'Bondadoso', 'Sociable'],
          quote: '¡Un amigo es lo mejor que hay!',
        },
        guest: {
          name: 'Invitado',
          description: '¡Eres un observador misterioso! Prefieres quedarte en las sombras, pero ves y notas todo.',
          traits: ['Misterioso', 'Observador', 'Tranquilo', 'Atento'],
          quote: 'El silencio es oro.',
        },
        pro: {
          name: 'Jugador Pro',
          description: '¡Eres un profesional motivado! Siempre te esfuerzas por la victoria y la perfección en todo.',
          traits: ['Motivado', 'Pro', 'Competitivo', 'Persistente'],
          quote: '¡La victoria es un estilo de vida!',
        },
      },
      questions: {
        q1: {
          text: 'Entras a un nuevo juego en Roblox. ¿Qué haces?',
          answers: {
            a1: { text: 'Estudiar cómo funciona todo, quiero crear el mío' },
            a2: { text: 'Correr por todas partes, presionar todos los botones' },
            a3: { text: 'Buscar otros jugadores para chatear' },
            a4: { text: 'Observar cómo juegan otros' },
            a5: { text: 'Ir directo a completar tareas' },
          },
        },
        q2: {
          text: '¿Cuál es tu tipo de juego favorito?',
          answers: {
            a1: { text: 'Creativo - construir y crear' },
            a2: { text: 'Divertido y caótico' },
            a3: { text: 'Rol - con comunicación' },
            a4: { text: 'Simuladores - observar y estudiar' },
            a5: { text: 'Competitivo - ¡ganar!' },
          },
        },
        q3: {
          text: '¡Conseguiste Robux! ¿En qué lo gastarás?',
          answers: {
            a1: { text: 'En herramientas para crear' },
            a2: { text: 'En algo genial y divertido' },
            a3: { text: 'En regalos para amigos' },
            a4: { text: 'Ahorrar por ahora, pensarlo' },
            a5: { text: 'En el mejor equipo' },
          },
        },
        q4: {
          text: '¿Cómo tratas a los recién llegados?',
          answers: {
            a1: { text: 'Puedo enseñarles a crear' },
            a2: { text: '¡Nos divertiremos juntos!' },
            a3: { text: 'Ayudarles a empezar' },
            a4: { text: 'Observar desde lejos' },
            a5: { text: 'Mostrarles cómo ganar' },
          },
        },
        q5: {
          text: '¿Qué te gusta más de los juegos?',
          answers: {
            a1: { text: 'Crear algo propio' },
            a2: { text: 'Reír y divertirse' },
            a3: { text: 'Chatear con amigos' },
            a4: { text: 'Estudiar mecánicas' },
            a5: { text: 'Ganar y ser el mejor' },
          },
        },
        q6: {
          text: 'Perdiste en un juego. ¿Tu reacción?',
          answers: {
            a1: { text: 'Construir algo para distraerme' },
            a2: { text: 'Reír y jugar de nuevo' },
            a3: { text: 'Chatear con amigos' },
            a4: { text: 'Analizar errores' },
            a5: { text: 'Entrenar hasta la victoria' },
          },
        },
        q7: {
          text: '¿Noche perfecta para ti?',
          answers: {
            a1: { text: 'Trabajar en mi proyecto' },
            a2: { text: 'Jugar cualquier cosa, lo principal es divertirse' },
            a3: { text: 'Pasar tiempo con amigos' },
            a4: { text: 'Sentarse tranquilamente solo' },
            a5: { text: 'Torneo o competencia' },
          },
        },
        q8: {
          text: '¿Qué avatar te gusta más?',
          answers: {
            a1: { text: 'Elegante y único' },
            a2: { text: 'Divertido y brillante' },
            a3: { text: 'Simple y amigable' },
            a4: { text: 'Discreto, ordinario' },
            a5: { text: 'Genial e intimidante' },
          },
        },
        q9: {
          text: '¿Qué quieres dejar en el juego?',
          answers: {
            a1: { text: 'Una gran creación' },
            a2: { text: 'Recuerdos divertidos' },
            a3: { text: 'Muchos amigos' },
            a4: { text: 'Nada, solo soy un observador' },
            a5: { text: 'Récords y logros' },
          },
        },
        q10: {
          text: '¿Tu lema en los juegos?',
          answers: {
            a1: { text: '¡Crea tu futuro!' },
            a2: { text: '¡Diviértete al máximo!' },
            a3: { text: '¡Los amigos lo son todo!' },
            a4: { text: 'Observar y aprender' },
            a5: { text: '¡Solo victoria!' },
          },
        },
      },
    },
    pt: {
      title: 'Quem você é do Roblox?',
      subtitle: 'Descubra seu arquétipo de jogo!',
      characters: {
        builderman: {
          name: 'Builderman',
          description: 'Você é um criador e líder nato! Adora construir, gerenciar e inspirar outros a fazer grandes coisas.',
          traits: ['Criador', 'Líder', 'Visionário', 'Trabalhador'],
          quote: 'Construa o mundo dos seus sonhos!',
        },
        noob: {
          name: 'Noob',
          description: 'Você é divertido e despreocupado! Não tem medo de tentar coisas novas e cometer erros. Seu otimismo é contagioso.',
          traits: ['Divertido', 'Despreocupado', 'Aberto', 'Otimista'],
          quote: 'O principal é se divertir!',
        },
        bacon: {
          name: 'Bacon Hair',
          description: 'Você é simples e amigável! Encontra facilmente terreno comum com todos e aprecia as alegrias simples.',
          traits: ['Amigável', 'Simples', 'Bondoso', 'Sociável'],
          quote: 'Um amigo é a melhor coisa que existe!',
        },
        guest: {
          name: 'Convidado',
          description: 'Você é um observador misterioso! Prefere ficar nas sombras, mas vê e nota tudo.',
          traits: ['Misterioso', 'Observador', 'Quieto', 'Atento'],
          quote: 'O silêncio é ouro.',
        },
        pro: {
          name: 'Jogador Pro',
          description: 'Você é um profissional determinado! Sempre se esforça pela vitória e perfeição em tudo.',
          traits: ['Determinado', 'Pro', 'Competitivo', 'Persistente'],
          quote: 'A vitória é um estilo de vida!',
        },
      },
      questions: {
        q1: {
          text: 'Você entra em um novo jogo no Roblox. O que faz?',
          answers: {
            a1: { text: 'Estudo como tudo funciona, quero criar o meu' },
            a2: { text: 'Corro por toda parte, pressiono todos os botões' },
            a3: { text: 'Procuro outros jogadores para conversar' },
            a4: { text: 'Observo como outros jogam' },
            a5: { text: 'Vou direto completar tarefas' },
          },
        },
        q2: {
          text: 'Qual é seu tipo de jogo favorito?',
          answers: {
            a1: { text: 'Criativo - construir e criar' },
            a2: { text: 'Divertido e caótico' },
            a3: { text: 'RPG - com comunicação' },
            a4: { text: 'Simuladores - observar e estudar' },
            a5: { text: 'Competitivo - vencer!' },
          },
        },
        q3: {
          text: 'Você ganhou Robux! Em que vai gastar?',
          answers: {
            a1: { text: 'Em ferramentas para criar' },
            a2: { text: 'Em algo legal e engraçado' },
            a3: { text: 'Em presentes para amigos' },
            a4: { text: 'Guardar por enquanto, pensar' },
            a5: { text: 'No melhor equipamento' },
          },
        },
        q4: {
          text: 'Como você trata novatos?',
          answers: {
            a1: { text: 'Posso ensiná-los a criar' },
            a2: { text: 'Vamos nos divertir juntos!' },
            a3: { text: 'Ajudo eles a começar' },
            a4: { text: 'Observo de longe' },
            a5: { text: 'Mostro como vencer' },
          },
        },
        q5: {
          text: 'O que você mais gosta em jogos?',
          answers: {
            a1: { text: 'Criar algo próprio' },
            a2: { text: 'Rir e se divertir' },
            a3: { text: 'Conversar com amigos' },
            a4: { text: 'Estudar mecânicas' },
            a5: { text: 'Vencer e ser o melhor' },
          },
        },
        q6: {
          text: 'Você perdeu em um jogo. Sua reação?',
          answers: {
            a1: { text: 'Construo algo para me distrair' },
            a2: { text: 'Rio e jogo de novo' },
            a3: { text: 'Conversar com amigos' },
            a4: { text: 'Analiso erros' },
            a5: { text: 'Treino até a vitória' },
          },
        },
        q7: {
          text: 'Noite perfeita para você?',
          answers: {
            a1: { text: 'Trabalhar no meu projeto' },
            a2: { text: 'Jogar qualquer coisa, o principal é diversão' },
            a3: { text: 'Passar tempo com amigos' },
            a4: { text: 'Sentar quieto sozinho' },
            a5: { text: 'Torneio ou competição' },
          },
        },
        q8: {
          text: 'Qual avatar você gosta mais?',
          answers: {
            a1: { text: 'Estiloso e único' },
            a2: { text: 'Engraçado e brilhante' },
            a3: { text: 'Simples e amigável' },
            a4: { text: 'Discreto, comum' },
            a5: { text: 'Legal e intimidador' },
          },
        },
        q9: {
          text: 'O que você quer deixar no jogo?',
          answers: {
            a1: { text: 'Uma grande criação' },
            a2: { text: 'Memórias divertidas' },
            a3: { text: 'Muitos amigos' },
            a4: { text: 'Nada, sou apenas um observador' },
            a5: { text: 'Recordes e conquistas' },
          },
        },
        q10: {
          text: 'Seu lema em jogos?',
          answers: {
            a1: { text: 'Crie seu futuro!' },
            a2: { text: 'Divirta-se ao máximo!' },
            a3: { text: 'Amigos são tudo!' },
            a4: { text: 'Observar e aprender' },
            a5: { text: 'Apenas vitória!' },
          },
        },
      },
    },
    fr: {
      title: 'Qui es-tu de Roblox?',
      subtitle: 'Découvre ton archétype de jeu!',
      characters: {},
      questions: {},
    },
    de: {
      title: 'Wer bist du aus Roblox?',
      subtitle: 'Finde heraus, welcher Spiel-Archetyp du bist!',
      characters: {
        builderman: {
          name: 'Builderman',
          description: 'Du bist ein geborener Schöpfer und Führer! Du liebst es zu bauen, zu verwalten und andere zu großen Taten zu inspirieren.',
          traits: ['Schöpfer', 'Führer', 'Visionär', 'Fleißig'],
          quote: 'Baue die Welt deiner Träume!',
        },
        noob: {
          name: 'Noob',
          description: 'Du bist lustig und sorglos! Du hast keine Angst, Neues auszuprobieren und Fehler zu machen. Dein Optimismus ist ansteckend.',
          traits: ['Lustig', 'Sorglos', 'Offen', 'Optimist'],
          quote: 'Hauptsache Spaß haben!',
        },
        bacon: {
          name: 'Bacon Hair',
          description: 'Du bist einfach und freundlich! Findest leicht gemeinsame Sprache mit jedem und schätzt einfache Freuden.',
          traits: ['Freundlich', 'Einfach', 'Gut', 'Gesellig'],
          quote: 'Ein Freund ist das Beste, was es gibt!',
        },
        guest: {
          name: 'Guest',
          description: 'Du bist ein geheimnisvoller Beobachter! Bleibst lieber im Schatten, siehst aber alles und bemerkst alles.',
          traits: ['Geheimnisvoll', 'Beobachter', 'Ruhig', 'Aufmerksam'],
          quote: 'Schweigen ist Gold.',
        },
        pro: {
          name: 'Pro Player',
          description: 'Du bist ein zielstrebiger Profi! Strebst immer nach Sieg und Perfektion in allem.',
          traits: ['Zielstrebig', 'Profi', 'Wettbewerbsfähig', 'Beharrlich'],
          quote: 'Sieg ist eine Lebensweise!',
        },
      },
      questions: {
        q1: {
          text: 'Du betrittst ein neues Spiel auf Roblox. Was tust du?',
          answers: {
            a1: { text: 'Studiere wie alles funktioniert, will mein eigenes erstellen' },
            a2: { text: 'Renne überall herum, drücke alle Knöpfe' },
            a3: { text: 'Suche andere Spieler zum Chatten' },
            a4: { text: 'Beobachte wie andere spielen' },
            a5: { text: 'Gehe direkt Aufgaben erledigen' },
          },
        },
        q2: {
          text: 'Welcher Spieltyp ist dein Favorit?',
          answers: {
            a1: { text: 'Kreativ - bauen und erschaffen' },
            a2: { text: 'Lustig und chaotisch' },
            a3: { text: 'Rollenspiel - mit Kommunikation' },
            a4: { text: 'Simulatoren - beobachten und studieren' },
            a5: { text: 'Wettbewerbsfähig - gewinnen!' },
          },
        },
        q3: {
          text: 'Du hast Robux bekommen! Wofür wirst du es ausgeben?',
          answers: {
            a1: { text: 'Für Werkzeuge zum Erstellen' },
            a2: { text: 'Für etwas Cooles und Lustiges' },
            a3: { text: 'Für Geschenke an Freunde' },
            a4: { text: 'Erst sparen, darüber nachdenken' },
            a5: { text: 'Für die beste Ausrüstung' },
          },
        },
        q4: {
          text: 'Wie behandelst du Neulinge?',
          answers: {
            a1: { text: 'Kann ihnen beibringen zu erstellen' },
            a2: { text: 'Wir werden zusammen Spaß haben!' },
            a3: { text: 'Helfe ihnen, sich zurechtzufinden' },
            a4: { text: 'Beobachte aus der Ferne' },
            a5: { text: 'Zeige ihnen wie man gewinnt' },
          },
        },
        q5: {
          text: 'Was gefällt dir an Spielen am meisten?',
          answers: {
            a1: { text: 'Etwas Eigenes erschaffen' },
            a2: { text: 'Lachen und Spaß haben' },
            a3: { text: 'Mit Freunden chatten' },
            a4: { text: 'Mechaniken studieren' },
            a5: { text: 'Gewinnen und der Beste sein' },
          },
        },
        q6: {
          text: 'Du hast in einem Spiel verloren. Deine Reaktion?',
          answers: {
            a1: { text: 'Baue etwas, um mich abzulenken' },
            a2: { text: 'Lache und spiele nochmal' },
            a3: { text: 'Chatte mit Freunden' },
            a4: { text: 'Analysiere Fehler' },
            a5: { text: 'Trainiere bis zum Sieg' },
          },
        },
        q7: {
          text: 'Perfekter Abend für dich?',
          answers: {
            a1: { text: 'An meinem Projekt arbeiten' },
            a2: { text: 'Alles spielen, Hauptsache Spaß' },
            a3: { text: 'Zeit mit Freunden verbringen' },
            a4: { text: 'Ruhig allein sitzen' },
            a5: { text: 'Turnier oder Wettbewerb' },
          },
        },
        q8: {
          text: 'Welcher Avatar gefällt dir mehr?',
          answers: {
            a1: { text: 'Stylisch und einzigartig' },
            a2: { text: 'Lustig und hell' },
            a3: { text: 'Einfach und freundlich' },
            a4: { text: 'Unauffällig, gewöhnlich' },
            a5: { text: 'Cool und einschüchternd' },
          },
        },
        q9: {
          text: 'Was willst du im Spiel hinterlassen?',
          answers: {
            a1: { text: 'Eine großartige Kreation' },
            a2: { text: 'Lustige Erinnerungen' },
            a3: { text: 'Viele Freunde' },
            a4: { text: 'Nichts, ich bin nur ein Beobachter' },
            a5: { text: 'Rekorde und Erfolge' },
          },
        },
        q10: {
          text: 'Dein Motto in Spielen?',
          answers: {
            a1: { text: 'Erschaffe deine Zukunft!' },
            a2: { text: 'Hab maximalen Spaß!' },
            a3: { text: 'Freunde sind alles!' },
            a4: { text: 'Beobachten und lernen' },
            a5: { text: 'Nur Sieg!' },
          },
        },
      },
    },
  },
  hogwarts: {
    ru: {
      title: 'Какой ты факультет Хогвартса?',
      subtitle: 'Распределяющая шляпа ждёт тебя!',
      characters: {
        gryffindor: {
          name: 'Гриффиндор',
          description: 'Ты храбрый и благородный! Не боишься рисковать ради правого дела и всегда защищаешь слабых.',
          traits: ['Храбрый', 'Благородный', 'Решительный', 'Рыцарь'],
          quote: 'Храбрость живёт в сердце!',
        },
        slytherin: {
          name: 'Слизерин',
          description: 'Ты амбициозный и хитрый! Знаешь чего хочешь и умеешь добиваться своих целей любыми путями.',
          traits: ['Амбициозный', 'Хитрый', 'Целеустремлённый', 'Лидер'],
          quote: 'Величие достигается упорством!',
        },
        ravenclaw: {
          name: 'Когтевран',
          description: 'Ты мудрый и любознательный! Обожаешь учиться и докапываться до истины во всём.',
          traits: ['Мудрый', 'Любознательный', 'Творческий', 'Интеллектуал'],
          quote: 'Знание — сила!',
        },
        hufflepuff: {
          name: 'Пуффендуй',
          description: 'Ты верный и трудолюбивый! Ценишь честность и дружбу, и всегда готов прийти на помощь.',
          traits: ['Верный', 'Трудолюбивый', 'Добрый', 'Честный'],
          quote: 'Дружба важнее всего!',
        },
      },
      questions: {},
    },
    en: {
      title: 'Which Hogwarts House are you?',
      subtitle: 'The Sorting Hat awaits you!',
      characters: {
        gryffindor: {
          name: 'Gryffindor',
          description: 'You are brave and noble! Not afraid to take risks for the right cause and always protect the weak.',
          traits: ['Brave', 'Noble', 'Determined', 'Knight'],
          quote: 'Courage lives in the heart!',
        },
        slytherin: {
          name: 'Slytherin',
          description: 'You are ambitious and cunning! You know what you want and know how to achieve your goals by any means.',
          traits: ['Ambitious', 'Cunning', 'Driven', 'Leader'],
          quote: 'Greatness is achieved through persistence!',
        },
        ravenclaw: {
          name: 'Ravenclaw',
          description: 'You are wise and curious! You love to learn and get to the truth in everything.',
          traits: ['Wise', 'Curious', 'Creative', 'Intellectual'],
          quote: 'Knowledge is power!',
        },
        hufflepuff: {
          name: 'Hufflepuff',
          description: 'You are loyal and hardworking! You value honesty and friendship, and are always ready to help.',
          traits: ['Loyal', 'Hardworking', 'Kind', 'Honest'],
          quote: 'Friendship is everything!',
        },
      },
      questions: {
        q1: {
          text: 'You found a wallet with money. What will you do?',
          answers: {
            a1: { text: 'Will look for the owner!' },
            a2: { text: 'Think about how to proceed better' },
            a3: { text: 'Take it to the police' },
            a4: { text: 'Study the contents for information' },
          },
        },
        q2: {
          text: 'Which subject at Hogwarts interests you more?',
          answers: {
            a1: { text: 'Defense Against the Dark Arts' },
            a2: { text: 'Potions' },
            a3: { text: 'Spells and Charms' },
            a4: { text: 'Care of Magical Creatures' },
          },
        },
        q3: {
          text: 'Your friend is in trouble. Your actions?',
          answers: {
            a1: { text: 'Rush to help immediately!' },
            a2: { text: 'Assess the situation and make a plan' },
            a3: { text: 'Look for a smart solution' },
            a4: { text: 'Call for help and support my friend' },
          },
        },
        q4: {
          text: 'What do you value most?',
          answers: {
            a1: { text: 'Bravery and honor' },
            a2: { text: 'Success and power' },
            a3: { text: 'Knowledge and wisdom' },
            a4: { text: 'Friendship and loyalty' },
          },
        },
        q5: {
          text: 'What will your Patronus be?',
          answers: {
            a1: { text: 'Lion or stag' },
            a2: { text: 'Snake or fox' },
            a3: { text: 'Eagle or raven' },
            a4: { text: 'Badger or dog' },
          },
        },
        q6: {
          text: 'Which room would you choose?',
          answers: {
            a1: { text: 'Tower with a view of the Quidditch field' },
            a2: { text: 'Dungeon with secrets' },
            a3: { text: 'Library with rare books' },
            a4: { text: 'Cozy room near the kitchen' },
          },
        },
        q7: {
          text: 'What would the Sorting Hat say about you?',
          answers: {
            a1: { text: '"What courage in the heart!"' },
            a2: { text: '"What great ambitions!"' },
            a3: { text: '"What a sharp mind!"' },
            a4: { text: '"What a kind heart!"' },
          },
        },
        q8: {
          text: 'Your approach to homework?',
          answers: {
            a1: { text: 'Do it quickly and run to play' },
            a2: { text: 'Do strategically important ones' },
            a3: { text: 'Study the topic deeper than needed' },
            a4: { text: 'Do it carefully and neatly' },
          },
        },
        q9: {
          text: 'What would you see in the Mirror of Erised?',
          answers: {
            a1: { text: 'Myself as a hero saving the world' },
            a2: { text: 'Myself successful and influential' },
            a3: { text: 'Myself knowing all the secrets of the world' },
            a4: { text: 'Myself surrounded by loving friends' },
          },
        },
        q10: {
          text: 'Your motto?',
          answers: {
            a1: { text: 'Courage conquers everything!' },
            a2: { text: 'The end justifies the means' },
            a3: { text: 'Knowledge is the key to everything' },
            a4: { text: 'Together we are stronger' },
          },
        },
      },
    },
    es: {
      title: '¿A qué casa de Hogwarts perteneces?',
      subtitle: '¡El sombrero seleccionador te espera!',
      characters: {
        gryffindor: {
          name: 'Gryffindor',
          description: '¡Eres valiente y noble! No tienes miedo de correr riesgos por la causa correcta y siempre proteges a los débiles.',
          traits: ['Valiente', 'Noble', 'Decidido', 'Caballero'],
          quote: '¡El coraje vive en el corazón!',
        },
        slytherin: {
          name: 'Slytherin',
          description: '¡Eres ambicioso y astuto! Sabes lo que quieres y sabes cómo lograr tus objetivos por cualquier medio.',
          traits: ['Ambicioso', 'Astuto', 'Determinado', 'Líder'],
          quote: '¡La grandeza se logra con persistencia!',
        },
        ravenclaw: {
          name: 'Ravenclaw',
          description: '¡Eres sabio y curioso! Te encanta aprender y llegar a la verdad en todo.',
          traits: ['Sabio', 'Curioso', 'Creativo', 'Intelectual'],
          quote: '¡El conocimiento es poder!',
        },
        hufflepuff: {
          name: 'Hufflepuff',
          description: '¡Eres leal y trabajador! Valoras la honestidad y la amistad, y siempre estás listo para ayudar.',
          traits: ['Leal', 'Trabajador', 'Amable', 'Honesto'],
          quote: '¡La amistad lo es todo!',
        },
      },
      questions: {
        q1: {
          text: 'Encontraste una billetera con dinero. ¿Qué harás?',
          answers: {
            a1: { text: '¡Buscaré al dueño!' },
            a2: { text: 'Pensaré cómo proceder mejor' },
            a3: { text: 'Llevarla a la policía' },
            a4: { text: 'Estudiar el contenido para información' },
          },
        },
        q2: {
          text: '¿Qué materia en Hogwarts te interesa más?',
          answers: {
            a1: { text: 'Defensa contra las Artes Oscuras' },
            a2: { text: 'Pociones' },
            a3: { text: 'Hechizos y encantamientos' },
            a4: { text: 'Cuidado de Criaturas Mágicas' },
          },
        },
        q3: {
          text: 'Tu amigo está en problemas. ¿Tus acciones?',
          answers: {
            a1: { text: '¡Correr a ayudar de inmediato!' },
            a2: { text: 'Evaluar la situación y hacer un plan' },
            a3: { text: 'Buscar una solución inteligente' },
            a4: { text: 'Pedir ayuda y apoyar a mi amigo' },
          },
        },
        q4: {
          text: '¿Qué valoras más?',
          answers: {
            a1: { text: 'Valentía y honor' },
            a2: { text: 'Éxito y poder' },
            a3: { text: 'Conocimiento y sabiduría' },
            a4: { text: 'Amistad y lealtad' },
          },
        },
        q5: {
          text: '¿Cuál será tu Patronus?',
          answers: {
            a1: { text: 'León o ciervo' },
            a2: { text: 'Serpiente o zorro' },
            a3: { text: 'Águila o cuervo' },
            a4: { text: 'Tejón o perro' },
          },
        },
        q6: {
          text: '¿Qué habitación elegirías?',
          answers: {
            a1: { text: 'Torre con vista al campo de Quidditch' },
            a2: { text: 'Mazmorra con secretos' },
            a3: { text: 'Biblioteca con libros raros' },
            a4: { text: 'Habitación acogedora cerca de la cocina' },
          },
        },
        q7: {
          text: '¿Qué diría el Sombrero Seleccionador sobre ti?',
          answers: {
            a1: { text: '"¡Qué coraje en el corazón!"' },
            a2: { text: '"¡Qué grandes ambiciones!"' },
            a3: { text: '"¡Qué mente aguda!"' },
            a4: { text: '"¡Qué corazón bondadoso!"' },
          },
        },
        q8: {
          text: '¿Tu enfoque a las tareas?',
          answers: {
            a1: { text: 'Hacerlo rápido y correr a jugar' },
            a2: { text: 'Hacer las estratégicamente importantes' },
            a3: { text: 'Estudiar el tema más profundo de lo necesario' },
            a4: { text: 'Hacerlo cuidadosamente y ordenadamente' },
          },
        },
        q9: {
          text: '¿Qué verías en el Espejo de Oesed?',
          answers: {
            a1: { text: 'Yo mismo como héroe salvando el mundo' },
            a2: { text: 'Yo mismo exitoso e influyente' },
            a3: { text: 'Yo mismo conociendo todos los secretos del mundo' },
            a4: { text: 'Yo mismo rodeado de amigos cariñosos' },
          },
        },
        q10: {
          text: '¿Tu lema?',
          answers: {
            a1: { text: '¡El coraje conquista todo!' },
            a2: { text: 'El fin justifica los medios' },
            a3: { text: 'El conocimiento es la clave de todo' },
            a4: { text: 'Juntos somos más fuertes' },
          },
        },
      },
    },
    pt: {
      title: 'Qual casa de Hogwarts você é?',
      subtitle: 'O chapéu seletor está esperando por você!',
      characters: {
        gryffindor: {
          name: 'Grifinória',
          description: 'Você é corajoso e nobre! Não tem medo de correr riscos pela causa certa e sempre protege os fracos.',
          traits: ['Corajoso', 'Nobre', 'Determinado', 'Cavaleiro'],
          quote: 'A coragem vive no coração!',
        },
        slytherin: {
          name: 'Sonserina',
          description: 'Você é ambicioso e astuto! Sabe o que quer e sabe como alcançar seus objetivos por qualquer meio.',
          traits: ['Ambicioso', 'Astuto', 'Determinado', 'Líder'],
          quote: 'A grandeza é alcançada através da persistência!',
        },
        ravenclaw: {
          name: 'Corvinal',
          description: 'Você é sábio e curioso! Adora aprender e chegar à verdade em tudo.',
          traits: ['Sábio', 'Curioso', 'Criativo', 'Intelectual'],
          quote: 'O conhecimento é poder!',
        },
        hufflepuff: {
          name: 'Lufa-Lufa',
          description: 'Você é leal e trabalhador! Valoriza honestidade e amizade, e está sempre pronto para ajudar.',
          traits: ['Leal', 'Trabalhador', 'Bondoso', 'Honesto'],
          quote: 'A amizade é tudo!',
        },
      },
      questions: {
        q1: {
          text: 'Você encontrou uma carteira com dinheiro. O que fará?',
          answers: {
            a1: { text: 'Vou procurar o dono!' },
            a2: { text: 'Pensar em como proceder melhor' },
            a3: { text: 'Levar para a polícia' },
            a4: { text: 'Estudar o conteúdo para informações' },
          },
        },
        q2: {
          text: 'Qual matéria em Hogwarts te interessa mais?',
          answers: {
            a1: { text: 'Defesa Contra as Artes das Trevas' },
            a2: { text: 'Poções' },
            a3: { text: 'Feitiços e Encantamentos' },
            a4: { text: 'Trato de Criaturas Mágicas' },
          },
        },
        q3: {
          text: 'Seu amigo está em apuros. Suas ações?',
          answers: {
            a1: { text: 'Correr para ajudar imediatamente!' },
            a2: { text: 'Avaliar a situação e fazer um plano' },
            a3: { text: 'Procurar uma solução inteligente' },
            a4: { text: 'Chamar ajuda e apoiar meu amigo' },
          },
        },
        q4: {
          text: 'O que você mais valoriza?',
          answers: {
            a1: { text: 'Coragem e honra' },
            a2: { text: 'Sucesso e poder' },
            a3: { text: 'Conhecimento e sabedoria' },
            a4: { text: 'Amizade e lealdade' },
          },
        },
        q5: {
          text: 'Qual será seu Patrono?',
          answers: {
            a1: { text: 'Leão ou veado' },
            a2: { text: 'Cobra ou raposa' },
            a3: { text: 'Águia ou corvo' },
            a4: { text: 'Texugo ou cachorro' },
          },
        },
        q6: {
          text: 'Qual quarto você escolheria?',
          answers: {
            a1: { text: 'Torre com vista para o campo de Quadribol' },
            a2: { text: 'Masmorra com segredos' },
            a3: { text: 'Biblioteca com livros raros' },
            a4: { text: 'Quarto aconchegante perto da cozinha' },
          },
        },
        q7: {
          text: 'O que o Chapéu Seletor diria sobre você?',
          answers: {
            a1: { text: '"Que coragem no coração!"' },
            a2: { text: '"Que grandes ambições!"' },
            a3: { text: '"Que mente afiada!"' },
            a4: { text: '"Que coração bondoso!"' },
          },
        },
        q8: {
          text: 'Sua abordagem aos deveres de casa?',
          answers: {
            a1: { text: 'Fazer rápido e correr para brincar' },
            a2: { text: 'Fazer os estrategicamente importantes' },
            a3: { text: 'Estudar o tópico mais profundamente do que necessário' },
            a4: { text: 'Fazer com cuidado e ordenadamente' },
          },
        },
        q9: {
          text: 'O que você veria no Espelho de Ojesed?',
          answers: {
            a1: { text: 'Eu mesmo como herói salvando o mundo' },
            a2: { text: 'Eu mesmo bem-sucedido e influente' },
            a3: { text: 'Eu mesmo conhecendo todos os segredos do mundo' },
            a4: { text: 'Eu mesmo cercado de amigos amorosos' },
          },
        },
        q10: {
          text: 'Seu lema?',
          answers: {
            a1: { text: 'A coragem conquista tudo!' },
            a2: { text: 'O fim justifica os meios' },
            a3: { text: 'O conhecimento é a chave para tudo' },
            a4: { text: 'Juntos somos mais fortes' },
          },
        },
      },
    },
    fr: {
      title: 'Quelle maison de Poudlard es-tu?',
      subtitle: 'Le choixpeau magique t\'attend!',
      characters: {},
      questions: {},
    },
    de: {
      title: 'Welches Haus von Hogwarts bist du?',
      subtitle: 'Der Sprechende Hut wartet auf dich!',
      characters: {
        gryffindor: {
          name: 'Gryffindor',
          description: 'Du bist mutig und edel! Du hast keine Angst, für die richtige Sache Risiken einzugehen und schützt immer die Schwachen.',
          traits: ['Mutig', 'Edel', 'Entschlossen', 'Ritter'],
          quote: 'Mut lebt im Herzen!',
        },
        slytherin: {
          name: 'Slytherin',
          description: 'Du bist ehrgeizig und gerissen! Du weißt, was du willst und weißt, wie du deine Ziele mit allen Mitteln erreichen kannst.',
          traits: ['Ehrgeizig', 'Gerissen', 'Zielstrebig', 'Führer'],
          quote: 'Größe wird durch Beharrlichkeit erreicht!',
        },
        ravenclaw: {
          name: 'Ravenclaw',
          description: 'Du bist weise und neugierig! Du liebst es zu lernen und der Wahrheit in allem auf den Grund zu gehen.',
          traits: ['Weise', 'Neugierig', 'Kreativ', 'Intellektuell'],
          quote: 'Wissen ist Macht!',
        },
        hufflepuff: {
          name: 'Hufflepuff',
          description: 'Du bist loyal und fleißig! Du schätzt Ehrlichkeit und Freundschaft und bist immer bereit zu helfen.',
          traits: ['Loyal', 'Fleißig', 'Freundlich', 'Ehrlich'],
          quote: 'Freundschaft ist alles!',
        },
      },
      questions: {
        q1: {
          text: 'Du hast eine Geldbörse mit Geld gefunden. Was wirst du tun?',
          answers: {
            a1: { text: 'Ich werde den Besitzer suchen!' },
            a2: { text: 'Ich denke darüber nach, wie ich besser vorgehen soll' },
            a3: { text: 'Ich bringe sie zur Polizei' },
            a4: { text: 'Ich studiere den Inhalt für Informationen' },
          },
        },
        q2: {
          text: 'Welches Fach in Hogwarts interessiert dich mehr?',
          answers: {
            a1: { text: 'Verteidigung gegen die dunklen Künste' },
            a2: { text: 'Zaubertränke' },
            a3: { text: 'Zaubersprüche und Zauber' },
            a4: { text: 'Pflege magischer Geschöpfe' },
          },
        },
        q3: {
          text: 'Dein Freund ist in Schwierigkeiten. Deine Handlungen?',
          answers: {
            a1: { text: 'Ich eile sofort zur Hilfe!' },
            a2: { text: 'Ich bewerte die Situation und mache einen Plan' },
            a3: { text: 'Ich suche nach einer klugen Lösung' },
            a4: { text: 'Ich rufe um Hilfe und unterstütze meinen Freund' },
          },
        },
        q4: {
          text: 'Was schätzt du am meisten?',
          answers: {
            a1: { text: 'Mut und Ehre' },
            a2: { text: 'Erfolg und Macht' },
            a3: { text: 'Wissen und Weisheit' },
            a4: { text: 'Freundschaft und Loyalität' },
          },
        },
        q5: {
          text: 'Was wird dein Patronus sein?',
          answers: {
            a1: { text: 'Löwe oder Hirsch' },
            a2: { text: 'Schlange oder Fuchs' },
            a3: { text: 'Adler oder Rabe' },
            a4: { text: 'Dachs oder Hund' },
          },
        },
        q6: {
          text: 'Welches Zimmer würdest du wählen?',
          answers: {
            a1: { text: 'Turm mit Blick auf das Quidditch-Feld' },
            a2: { text: 'Kerker mit Geheimnissen' },
            a3: { text: 'Bibliothek mit seltenen Büchern' },
            a4: { text: 'Gemütliches Zimmer in der Nähe der Küche' },
          },
        },
        q7: {
          text: 'Was würde der Sprechende Hut über dich sagen?',
          answers: {
            a1: { text: '"Was für Mut im Herzen!"' },
            a2: { text: '"Was für große Ambitionen!"' },
            a3: { text: '"Was für ein scharfer Verstand!"' },
            a4: { text: '"Was für ein gutes Herz!"' },
          },
        },
        q8: {
          text: 'Dein Ansatz zu Hausaufgaben?',
          answers: {
            a1: { text: 'Ich mache sie schnell und renne zum Spielen' },
            a2: { text: 'Ich mache strategisch wichtige' },
            a3: { text: 'Ich studiere das Thema tiefer als nötig' },
            a4: { text: 'Ich mache sie sorgfältig und ordentlich' },
          },
        },
        q9: {
          text: 'Was würdest du im Spiegel Nerhegeb sehen?',
          answers: {
            a1: { text: 'Mich selbst als Helden, der die Welt rettet' },
            a2: { text: 'Mich selbst erfolgreich und einflussreich' },
            a3: { text: 'Mich selbst, der alle Geheimnisse der Welt kennt' },
            a4: { text: 'Mich selbst umgeben von liebenden Freunden' },
          },
        },
        q10: {
          text: 'Dein Motto?',
          answers: {
            a1: { text: 'Mut besiegt alles!' },
            a2: { text: 'Der Zweck heiligt die Mittel' },
            a3: { text: 'Wissen ist der Schlüssel zu allem' },
            a4: { text: 'Gemeinsam sind wir stärker' },
          },
        },
      },
    },
  },
}

/**
 * Функция для перевода квиза на выбранный язык
 */
export function translateQuiz(quiz: Quiz, language: Language): Quiz {
  try {
    const translation = quizTranslations[quiz.id]?.[language]
    
    // Если перевода нет или title пустой, возвращаем оригинал
    if (!translation || !translation.title || translation.title.trim() === '') {
      return quiz
    }

    // Создаем переведенную версию квиза
    return {
      ...quiz,
      title: translation.title,
      subtitle: translation.subtitle,
      characters: quiz.characters.map(char => {
        const charTranslation = translation.characters[char.id]
        if (!charTranslation) return char
        
        return {
          ...char,
          name: charTranslation.name,
          description: charTranslation.description,
          traits: charTranslation.traits,
          quote: charTranslation.quote,
        }
      }),
      questions: quiz.questions.map(question => {
        const questionTranslation = translation.questions[question.id]
        if (!questionTranslation) return question
        
        return {
          ...question,
          text: questionTranslation.text,
          answers: question.answers.map(answer => {
            const answerTranslation = questionTranslation.answers[answer.id]
            if (!answerTranslation) return answer
            
            return {
              ...answer,
              text: answerTranslation.text,
            }
          }),
        }
      }),
    }
  } catch (error) {
    console.error('Error translating quiz:', error)
    // В случае ошибки возвращаем оригинал
    return quiz
  }
}

/**
 * Функция для перевода результата квиза на выбранный язык
 */
export function translateResult(result: QuizResult, language: Language): QuizResult {
  try {
    const translation = quizTranslations[result.quiz.id]?.[language]
    
    // Если перевода нет или title пустой, возвращаем оригинал
    if (!translation || !translation.title || translation.title.trim() === '') {
      return result
    }

    const charTranslation = translation.characters[result.character.id]
    
    return {
      ...result,
      quiz: translateQuiz(result.quiz, language),
      character: charTranslation ? {
        ...result.character,
        name: charTranslation.name,
        description: charTranslation.description,
        traits: charTranslation.traits,
        quote: charTranslation.quote,
      } : result.character,
    }
  } catch (error) {
    console.error('Error translating result:', error)
    // В случае ошибки возвращаем оригинал
    return result
  }
}

