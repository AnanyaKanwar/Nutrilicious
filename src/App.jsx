import { useState } from 'react'
import './App.css'

function App() {
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [showRegisterModal, setShowRegisterModal] = useState(false)
  const [loginType, setLoginType] = useState(null)
  const [registerType, setRegisterType] = useState(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [selectedSamplePlan, setSelectedSamplePlan] = useState(null)
  const [showChatBot, setShowChatBot] = useState(false)
  const [chatMessages, setChatMessages] = useState([
    { type: 'bot', text: 'Hello! 👋 I\'m your Nutrilicious assistant powered by AI. How can I help you today?' }
  ])
  const [userInput, setUserInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userType, setUserType] = useState(null)
  const [children, setChildren] = useState([])
  const [selectedChild, setSelectedChild] = useState(null)
  const [showAddChildModal, setShowAddChildModal] = useState(false)
  const [showAddDetailsModal, setShowAddDetailsModal] = useState(false)
  const [showAddMealModal, setShowAddMealModal] = useState(false)
  const [dashboardView, setDashboardView] = useState('overview')

  // Nutritionist Dashboard State
  const [patients, setPatients] = useState([
    {
      id: 1,
      name: 'Aarav Kumar',
      age: 8,
      gender: 'male',
      parentName: 'Mrs. Kumar',
      details: {
        height: 125,
        weight: 26,
        allergies: ['Nuts'],
        dietaryPreference: 'vegetarian',
        medicalConditions: 'None'
      },
      mealPlans: [{
        id: 1001,
        weekStart: '2026-02-24',
        meals: [
          {
            day: 'Monday',
            breakfast: { name: 'Idli with Sambar', calories: 280, protein: '9g', carbs: '42g', calcium: '180mg' },
            lunch: { name: 'Rajma Rice Bowl', calories: 420, protein: '16g', carbs: '65g', calcium: '160mg' },
            snack: { name: 'Apple slices with peanut butter', calories: 150, protein: '4g', carbs: '18g', calcium: '40mg' },
            dinner: { name: 'Vegetable Pulao', calories: 320, protein: '11g', carbs: '48g', calcium: '110mg' }
          },
          {
            day: 'Tuesday',
            breakfast: { name: 'Poha with Peanuts', calories: 250, protein: '8g', carbs: '38g', calcium: '120mg' },
            lunch: { name: 'Chole with Brown Rice', calories: 450, protein: '17g', carbs: '68g', calcium: '180mg' },
            snack: { name: 'Banana Smoothie', calories: 180, protein: '6g', carbs: '28g', calcium: '200mg' },
            dinner: { name: 'Dal Khichdi', calories: 300, protein: '12g', carbs: '45g', calcium: '100mg' }
          }
        ]
      }],
      foodIntakeHistory: [
        {
          id: 2001,
          date: '2026-02-24',
          mealType: 'breakfast',
          items: [{ name: 'Idli', category: 'grain' }, { name: 'Sambar', category: 'vegetable' }],
          nutrition: { calories: 280, protein: '9g', calcium: '180mg' }
        }
      ]
    },
    {
      id: 2,
      name: 'Ananya Sharma',
      age: 6,
      gender: 'female',
      parentName: 'Mr. Sharma',
      details: {
        height: 115,
        weight: 21,
        allergies: ['Dairy'],
        dietaryPreference: 'vegan',
        medicalConditions: 'Lactose intolerant'
      },
      mealPlans: [],
      foodIntakeHistory: []
    },
    {
      id: 3,
      name: 'Rohan Patel',
      age: 10,
      gender: 'male',
      parentName: 'Mrs. Patel',
      details: {
        height: 140,
        weight: 35,
        allergies: [],
        dietaryPreference: 'non-vegetarian',
        medicalConditions: 'None'
      },
      mealPlans: [],
      foodIntakeHistory: []
    }
  ])
  const [selectedPatient, setSelectedPatient] = useState(null)
  const [showEditMealPlanModal, setShowEditMealPlanModal] = useState(false)
  const [showCreateMealPlanModal, setShowCreateMealPlanModal] = useState(false)
  const [editingMealDay, setEditingMealDay] = useState(null)
  const [nutritionistView, setNutritionistView] = useState('patients')

  // Admin Dashboard State
  const [adminView, setAdminView] = useState('overview')
  const [users, setUsers] = useState([
    { id: 1, name: 'Priya Kumar', email: 'priya@example.com', type: 'parent', children: 2, joinedDate: '2026-01-15', status: 'active' },
    { id: 2, name: 'Rahul Sharma', email: 'rahul@example.com', type: 'parent', children: 1, joinedDate: '2026-02-01', status: 'active' },
    { id: 3, name: 'Anita Patel', email: 'anita@example.com', type: 'parent', children: 3, joinedDate: '2026-01-20', status: 'active' }
  ])
  const [nutritionists, setNutritionists] = useState([
    { id: 1, name: 'Dr. Meera Singh', email: 'meera@nutri.com', patients: 15, specialization: 'Pediatric Nutrition', joinedDate: '2025-12-01', status: 'active', rating: 4.8 },
    { id: 2, name: 'Dr. Arjun Reddy', email: 'arjun@nutri.com', patients: 12, specialization: 'Child Nutrition', joinedDate: '2026-01-10', status: 'active', rating: 4.6 },
    { id: 3, name: 'Dr. Kavya Iyer', email: 'kavya@nutri.com', patients: 8, specialization: 'Sports Nutrition', joinedDate: '2026-02-05', status: 'pending', rating: 4.9 }
  ])
  const [selectedUser, setSelectedUser] = useState(null)
  const [showUserModal, setShowUserModal] = useState(false)

  // Chatbot knowledge base
  const knowledgeBase = [
    {
      keywords: ['ragi', 'ragi jelly', 'cake'],
      answer: '🍰 **Ragi Jelly Cake** - A delicious finger millet cake made with jaggery and pure ghee!|⏱️ Time: 20 mins | 👶 Age: 2+ years | 🍽️ Servings: 4-6 pieces||💡 Key Benefits:|✓ Rich in calcium for strong bones|✓ High in iron (prevents anemia)|✓ Finger millet is a superfood for growing kids|✓ No refined sugar - uses natural jaggery||Click on Recipes section to see full ingredients & instructions!'
    },
    {
      keywords: ['biscuit', 'wheat biscuits', 'whole wheat'],
      answer: '🍪 **Whole Wheat Biscuits** - Nutritious homemade biscuits with zero refined sugar!|⏱️ Time: 25 mins | 👶 Age: 1+ years | 🍽️ Servings: 12-15 biscuits||✨ Perfect for:|✓ Tea-time snacking|✓ Teething toddlers|✓ On-the-go nutrition|✓ No added preservatives||View full recipe in our Recipes section!'
    },
    {
      keywords: ['golden milk', 'smoothie', 'milk'],
      answer: '🥛 **Golden Milk Smoothie** - A warming, nutritious drink with turmeric and natural sweetness!|⏱️ Time: 10 mins | 👶 Age: 2+ years | 🍽️ Servings: 1-2 cups||🌟 Health Benefits:|✓ Turmeric has anti-inflammatory properties|✓ Milk provides calcium for bone development|✓ Natural sweetness from jaggery|✓ Perfect for immunity building||Learn to make it in the Recipes section!'
    },
    {
      keywords: ['recipe', 'recipes', 'cook', 'cooking', 'meal', 'food'],
      answer: '🍳 **Recipe Collection**||🍰 Ragi Jelly Cake (Age 2+)|🍪 Whole Wheat Biscuits (Age 1+)|🥛 Golden Milk Smoothie (Age 2+)||Each recipe includes:|✓ Complete ingredients list|✓ Step-by-step instructions|✓ Full nutritional information|✓ Health benefits|✓ Storage tips|✓ Expert recommendations||Explore all recipes now!'
    },
    {
      keywords: ['meal plan', 'sample plan', 'weekly plan', 'week', '7-day', 'breakfast', 'lunch', 'dinner', 'snack'],
      answer: '📅 **7-Day Sample Meal Plan**||Features:|✓ 5 meals per day (Breakfast, Snack, Lunch, Evening, Dinner)|✓ Customized for children 2+ years|✓ All meals are balanced & nutritious|✓ Includes our featured recipes|✓ Full nutritional breakdown||🔍 Sample Days Include:|Breakfast • Mid-morning Snack • Lunch • Evening Snack • Dinner||Click "View Sample Plan" to see the full week!'
    },
    {
      keywords: ['portion', 'serving', 'size', 'quantity', 'amount', 'how much'],
      answer: '🍽️ **Portion Sizes for Children 2-5 Years**||🥣 Breakfast: 150-200ml (1 serving)|🍎 Snacks: 50-100g (ragi cake piece, handful of biscuits)|🍲 Lunch: 200-250ml (1 serving)|🥤 Evening: 100-150ml (smoothie/snack)|🍽️ Dinner: 150-200ml (1 serving)||⚠️ Always supervise eating and cut food into age-appropriate sizes!'
    },
    {
      keywords: ['allergy', 'allergic', 'intolerance', 'gluten', 'dairy', 'nut'],
      answer: '⚠️ **Allergy Information**||🥜 Nuts: Our recipes contain nuts (cashews, almonds). Check for nut allergies.|🌾 Gluten: Whole wheat biscuits contain gluten. Not suitable if celiac.|🥛 Dairy: All recipes use milk/ghee. Not suitable for lactose intolerance.||💡 Customization Tips:|✓ Consult your pediatrician before introducing new foods|✓ Introduce one new ingredient at a time|✓ Watch for allergic reactions|✓ Always read ingredient labels||👨‍⚕️ Contact our Nutritionists for personalized advice!'
    },
    {
      keywords: ['storage', 'store', 'keep', 'preserve', 'freshen', 'container'],
      answer: '📦 **Food Storage Guide**||🍰 Ragi Jelly Cake:|✓ Room temp: 2-3 days in airtight container|✓ Refrigerator: Up to 5 days|✓ Freezer: Up to 2 weeks||🍪 Whole Wheat Biscuits:|✓ Airtight container: Up to 7 days|✓ Keep away from moisture|✓ Store in cool, dry place||🥛 Golden Milk Smoothie:|✓ Best consumed fresh|✓ Refrigerate up to 24 hours||💡 Pro Tip: Biscuits stay crispy in airtight containers with silica packets!'
    },
    {
      keywords: ['login', 'sign in', 'account', 'register', 'sign up', 'password', 'email'],
      answer: '🔐 **Account Types & Features**||👨‍👩‍👧‍👦 PARENT Account|✓ Create child profiles|✓ Access personalized meal plans|✓ Track nutrition progress|✓ Get expert recommendations||👨‍⚕️ NUTRITIONIST Account|✓ Verify meal plans|✓ Manage client accounts|✓ Provide expert guidance|✓ Update nutritional content||⚙️ ADMIN Account|✓ Manage all users|✓ Update platform content|✓ Monitor analytics|✓ System management||👉 Click Login/Register button to get started!'
    },
    {
      keywords: ['age', 'children', 'toddler', 'baby', 'kid', 'year', 'old', 'months'],
      answer: '👶 **Age-Appropriate Recommendations**||🍼 18-24 months: Soft foods, small bites|👧 2-3 years: Our suggested starting age|🧒 3-5 years: Full meal portions|👦 5+ years: Adult-sized portions||📋 Our Focus:|Specially designed for 2+ years with:|✓ Soft, easy-to-digest foods|✓ Age-appropriate textures|✓ Proper nutritional balance|✓ Safe, supervised eating||⚠️ Always consult your pediatrician before introducing new foods!'
    },
    {
      keywords: ['login', 'sign in', 'account', 'register', 'sign up'],
      answer: '🔐 We have three account types:\n👨‍👩‍👧‍👦 Parent - Access meal plans for your children\n👨‍⚕️ Nutritionist - Verify and manage meal plans\n⚙️ Admin - Manage the platform\n\nClick the Login or Register button in the top right!'
    },
    {
      keywords: ['nutrition', 'nutritional', 'protein', 'calcium', 'iron', 'fiber', 'nutrients', 'vitamin', 'mineral'],
      answer: '💪 **Daily Nutritional Target (2-3 years)**||💪 Protein: 20-25g|• Essential for growth & development|• Found in all our recipes||🦴 Calcium: 600-800mg|• Strong bones & teeth|• Ragi cake is calcium-rich||⚡ Iron: 8-10mg|• Prevents anemia|• Finger millet is iron-packed||🥬 Fiber: 15-20g|• Good digestion|• Whole wheat provides plenty||📊 All our meal plans meet these targets!'
    },
    {
      keywords: ['ingredient', 'sugar', 'natural', 'organic', 'healthy', 'refined', 'jaggery', 'ghee'],
      answer: '✅ **Our Ingredient Promise**||🚫 NO Refined Sugar|✓ Use natural jaggery instead|✓ Better for developing teeth||🚫 NO Artificial Ingredients|✓ 100% natural components|✓ No preservatives or colors||✅ PURE GHEE|✓ Better digestion|✓ Rich in fat-soluble vitamins||✅ WHOLE GRAINS|✓ Finger millet (ragi) is a superfood|✓ No refined white flour||🌱 Every ingredient is carefully selected for your child\'s health!'
    },
    {
      keywords: ['expert', 'nutritionist', 'doctor', 'professional', 'trust', 'verified', 'certified'],
      answer: '👨‍⚕️ **Expert Backed Platform**||✅ Verified Nutritionists|✓ Multi-year experience|✓ Certified professionals|✓ Ongoing support available||✅ Medical Standards|✓ Follow WHO guidelines|✓ Aligned with pediatric nutrition|✓ Evidence-based approach||✅ You Can Trust Us|✓ No commercial ingredients|✓ Child health is our priority|✓ Transparency in all processes||👉 Visit our Experts section to meet our team!'
    },
    {
      keywords: ['benefit', 'advantage', 'why', 'better', 'features', 'special'],
      answer: '🌟 **Why Choose Nutrilicious?**||1️⃣ INDIAN RECIPES|✓ Designed for Indian children|✓ Uses familiar, local ingredients|✓ Respects cultural preferences||2️⃣ EXPERT VERIFIED|✓ Created by nutritionists|✓ Medically approved|✓ Science-backed||3️⃣ HEALTHY CHOICE|✓ No artificial additives|✓ Natural ingredients only|✓ Perfect nutrition balance||4️⃣ EASY TO USE|✓ Simple recipes|✓ Clear instructions|✓ Quick meal plans||5️⃣ GROWTH SUPPORT|✓ Optimal development|✓ Strong bones & immunity|✓ Healthy habits for life!'
    },
    {
      keywords: ['preparation', 'prepare', 'cooking tips', 'tips', 'how to', 'cooking method'],
      answer: '👨‍🍳 **Cooking Tips & Tricks**||🍰 Ragi Jelly Cake|✓ Don\'t overmix batter (keeps it fluffy)|✓ Steam instead of bake (more moist)|✓ Add nuts for extra nutrition|✓ Use fresh ragi flour||🍪 Whole Wheat Biscuits|✓ Mix ghee evenly for crispness|✓ Don\'t add too much milk|✓ Cut into fun shapes (kids love it!)|✓ Store in airtight container||🥛 Golden Milk Smoothie|✓ Use warm milk (better absorption)|✓ Add turmeric slowly|✓ Serve fresh for best taste|✓ Adjust sweetness with jaggery||💡 Pro Tip: Cook with your child!'
    },
    {
      keywords: ['contact', 'help', 'support', 'question', 'issue', 'problem', 'unclear', 'confused'],
      answer: '📧 **Need Help? We\'re Here!**||🎯 Quick Help|✓ Explore FAQ section|✓ Check Recipes in detail|✓ Review Sample Meal Plans||👨‍⚕️ Expert Consultation|✓ Visit our Experts section|✓ Connect with nutritionists|✓ Get personalized advice||💬 Use This Chat|✓ Ask any Nutrilicious question|✓ I\'m here 24/7|✓ Quick responses||📞 For Serious Concerns|✓ Consult your pediatrician|✓ Seek professional medical advice||✨ We\'re committed to your child\'s health!'
    },
    {
      keywords: ['hello', 'hi', 'hey', 'start', 'help', 'what', 'info', 'information', 'guide', 'welcome'],
      answer: '👋 **Welcome to Nutrilicious!**||I\'m your AI Assistant. I can help with:||🍳 RECIPES|• Ragi Jelly Cake, Biscuits, Golden Milk|• Ingredients, instructions & nutrition||📅 MEAL PLANS|• 7-day sample plans|• Balanced nutrition guide||👶 CHILD NUTRITION|• Age-appropriate foods|• Portion sizes|• Allergy info||🔐 ACCOUNT HELP|• Login/Register guide|• Account types||💡 TIPS & TRICKS|• Cooking methods|• Storage guide|• Expert advice||💬 Just ask me anything!'
    }
  ]

  const findAnswer = (text) => {
    const lowerText = text.toLowerCase()
    for (const item of knowledgeBase) {
      if (item.keywords.some(keyword => lowerText.includes(keyword))) {
        return item.answer
      }
    }
    return "I'm not sure about that. Feel free to explore our website or check the Experts section for personalized help! 😊"
  }

  const formatAnswer = (text) => {
    return text.split('|').map((line, idx) => (
      <div key={idx} className="mb-2">
        {line}
      </div>
    ))
  }

  const handleChatSubmit = async (e) => {
    e.preventDefault()
    if (userInput.trim() === '') return

    const newMessages = [
      ...chatMessages,
      { type: 'user', text: userInput }
    ]
    setChatMessages(newMessages)
    setUserInput('')
    setIsLoading(true)

    try {
      const response = await fetch('https://ai-proxy.lab.epam.com/openai/deployments/gpt-4/chat/completions?api-version=2024-02-01', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'api-key': 'dial-n142l6vepfti3waukndzaaai4c5'
        },
        body: JSON.stringify({
          messages: [
            {
              role: 'system',
              content: `You are a helpful AI assistant for Nutrilicious, a platform providing nutritious meal plans and recipes for children aged 2+. 
              
              Key Information About Nutrilicious:
              - We offer 3 featured recipes: Ragi Jelly Cake, Whole Wheat Biscuits, Golden Milk Smoothie
              - All recipes use natural ingredients with NO refined sugar or artificial additives
              - We use jaggery for natural sweetness and pure ghee
              - Our meal plans are designed for children 2+ years old
              - We provide 7-day sample meal plans with 5 meals per day
              - Account types: Parent (for meal planning), Nutritionist (for verification), Admin (for platform management)
              - Our nutritionists are certified and follow WHO guidelines
              - All recipes and meal plans are medically verified
              
              When answering questions:
              1. Always relate answers back to Nutrilicious platform features
              2. Provide helpful, accurate information about child nutrition
              3. Recommend consulting pediatricians for medical concerns
              4. Use emojis to make responses friendly and engaging
              5. Keep responses concise but informative
              6. Guide users to explore Recipes, Meal Plans, and Experts sections`
            },
            {
              role: 'user',
              content: userInput
            }
          ],
          temperature: 0.7,
          max_tokens: 500
        })
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        console.error('API Error Response:', errorData)
        throw new Error(`API Error: ${response.status}`)
      }

      const data = await response.json()
      const aiResponse = data.choices[0].message.content

      setChatMessages([...newMessages, { type: 'bot', text: aiResponse }])
    } catch (error) {
      console.error('Chat error:', error)
      setChatMessages([...newMessages, { 
        type: 'bot', 
        text: '💡 I had trouble connecting to the AI service. Please check your internet connection and try again, or visit our Experts section for personalized help! 😊' 
      }])
    } finally {
      setIsLoading(false)
    }
  }

  // Parent Dashboard Functions
  const handleLogin = (email, password, type) => {
    setIsLoggedIn(true)
    setUserType(type)
    setShowLoginModal(false)
    setLoginType(null)
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setUserType(null)
    setChildren([])
    setSelectedChild(null)
    setDashboardView('overview')
  }

  const handleAddChild = (childData) => {
    const newChild = {
      id: Date.now(),
      ...childData,
      details: null,
      mealPlans: [],
      foodIntakeHistory: []
    }
    setChildren([...children, newChild])
    setShowAddChildModal(false)
    setSelectedChild(newChild)
    setShowAddDetailsModal(true)
  }

  const handleAddChildDetails = (details) => {
    const updatedChildren = children.map(child =>
      child.id === selectedChild.id ? { ...child, details } : child
    )
    setChildren(updatedChildren)
    setSelectedChild({ ...selectedChild, details })
    setShowAddDetailsModal(false)
    generateMealPlan(selectedChild.id, details)
  }

  const generateMealPlan = (childId, details) => {
    const mealPlan = {
      id: Date.now(),
      weekStart: new Date().toISOString().split('T')[0],
      meals: [
        {
          day: 'Monday',
          breakfast: { name: 'Ragi Porridge with Banana', calories: 250, protein: '8g', carbs: '35g', calcium: '200mg' },
          lunch: { name: 'Brown Rice with Dal and Vegetables', calories: 400, protein: '15g', carbs: '60g', calcium: '150mg' },
          snack: { name: 'Whole Wheat Biscuits', calories: 150, protein: '3g', carbs: '20g', calcium: '50mg' },
          dinner: { name: 'Vegetable Khichdi', calories: 300, protein: '10g', carbs: '45g', calcium: '100mg' }
        },
        {
          day: 'Tuesday',
          breakfast: { name: 'Golden Milk Smoothie', calories: 200, protein: '10g', carbs: '25g', calcium: '300mg' },
          lunch: { name: 'Quinoa Pulao with Paneer', calories: 450, protein: '18g', carbs: '55g', calcium: '250mg' },
          snack: { name: 'Ragi Jelly Cake', calories: 180, protein: '4g', carbs: '28g', calcium: '180mg' },
          dinner: { name: 'Moong Dal Cheela with Vegetables', calories: 280, protein: '12g', carbs: '35g', calcium: '120mg' }
        }
      ]
    }

    const updatedChildren = children.map(child =>
      child.id === childId ? { ...child, mealPlans: [mealPlan] } : child
    )
    setChildren(updatedChildren)
    if (selectedChild?.id === childId) {
      setSelectedChild({ ...selectedChild, mealPlans: [mealPlan] })
    }
  }

  const handleAddMeal = (mealData) => {
    const foodIntakeEntry = {
      id: Date.now(),
      date: mealData.date,
      mealType: mealData.mealType,
      items: mealData.items,
      nutrition: mealData.nutrition
    }

    const updatedChildren = children.map(child =>
      child.id === selectedChild.id
        ? { ...child, foodIntakeHistory: [...child.foodIntakeHistory, foodIntakeEntry] }
        : child
    )
    setChildren(updatedChildren)
    setSelectedChild({
      ...selectedChild,
      foodIntakeHistory: [...selectedChild.foodIntakeHistory, foodIntakeEntry]
    })
    setShowAddMealModal(false)
  }

  const calculateProgress = () => {
    if (!selectedChild || !selectedChild.foodIntakeHistory.length) {
      return {
        calories: 0,
        protein: 0,
        calcium: 0,
        vegetables: 0,
        fruits: 0
      }
    }

    const today = new Date().toISOString().split('T')[0]
    const todaysMeals = selectedChild.foodIntakeHistory.filter(entry => entry.date === today)

    const totals = todaysMeals.reduce((acc, meal) => ({
      calories: acc.calories + (meal.nutrition.calories || 0),
      protein: acc.protein + parseInt(meal.nutrition.protein || '0'),
      calcium: acc.calcium + parseInt(meal.nutrition.calcium || '0'),
      vegetables: acc.vegetables + (meal.items.filter(item => item.category === 'vegetable').length),
      fruits: acc.fruits + (meal.items.filter(item => item.category === 'fruit').length)
    }), { calories: 0, protein: 0, calcium: 0, vegetables: 0, fruits: 0 })

    const goals = {
      calories: 1800,
      protein: 50,
      calcium: 1000,
      vegetables: 5,
      fruits: 3
    }

    return {
      calories: Math.min((totals.calories / goals.calories) * 100, 100),
      protein: Math.min((totals.protein / goals.protein) * 100, 100),
      calcium: Math.min((totals.calcium / goals.calcium) * 100, 100),
      vegetables: Math.min((totals.vegetables / goals.vegetables) * 100, 100),
      fruits: Math.min((totals.fruits / goals.fruits) * 100, 100)
    }
  }

  // Nutritionist Dashboard Functions
  const handleCreateMealPlanForPatient = (patientId, mealPlanData) => {
    const mealPlan = {
      id: Date.now(),
      weekStart: mealPlanData.weekStart,
      meals: mealPlanData.meals
    }

    const updatedPatients = patients.map(patient =>
      patient.id === patientId ? { ...patient, mealPlans: [...patient.mealPlans, mealPlan] } : patient
    )
    setPatients(updatedPatients)
    if (selectedPatient?.id === patientId) {
      setSelectedPatient({ ...selectedPatient, mealPlans: [...selectedPatient.mealPlans, mealPlan] })
    }
    setShowCreateMealPlanModal(false)
  }

  const handleEditMealPlan = (patientId, mealPlanId, updatedMeal) => {
    const updatedPatients = patients.map(patient => {
      if (patient.id === patientId) {
        const updatedMealPlans = patient.mealPlans.map(plan => {
          if (plan.id === mealPlanId) {
            const updatedMeals = plan.meals.map(meal =>
              meal.day === updatedMeal.day ? updatedMeal : meal
            )
            return { ...plan, meals: updatedMeals }
          }
          return plan
        })
        return { ...patient, mealPlans: updatedMealPlans }
      }
      return patient
    })
    setPatients(updatedPatients)
    if (selectedPatient?.id === patientId) {
      const updatedPatient = updatedPatients.find(p => p.id === patientId)
      setSelectedPatient(updatedPatient)
    }
    setShowEditMealPlanModal(false)
  }

  const calculateProgressForPatient = (patient) => {
    if (!patient || !patient.foodIntakeHistory.length) {
      return {
        calories: 0,
        protein: 0,
        calcium: 0,
        vegetables: 0,
        fruits: 0
      }
    }

    const today = new Date().toISOString().split('T')[0]
    const todaysMeals = patient.foodIntakeHistory.filter(entry => entry.date === today)

    const totals = todaysMeals.reduce((acc, meal) => ({
      calories: acc.calories + (meal.nutrition.calories || 0),
      protein: acc.protein + parseInt(meal.nutrition.protein || '0'),
      calcium: acc.calcium + parseInt(meal.nutrition.calcium || '0'),
      vegetables: acc.vegetables + (meal.items.filter(item => item.category === 'vegetable').length),
      fruits: acc.fruits + (meal.items.filter(item => item.category === 'fruit').length)
    }), { calories: 0, protein: 0, calcium: 0, vegetables: 0, fruits: 0 })

    const goals = {
      calories: 1800,
      protein: 50,
      calcium: 1000,
      vegetables: 5,
      fruits: 3
    }

    return {
      calories: Math.min((totals.calories / goals.calories) * 100, 100),
      protein: Math.min((totals.protein / goals.protein) * 100, 100),
      calcium: Math.min((totals.calcium / goals.calcium) * 100, 100),
      vegetables: Math.min((totals.vegetables / goals.vegetables) * 100, 100),
      fruits: Math.min((totals.fruits / goals.fruits) * 100, 100)
    }
  }

  const recipes = [
    {
      id: 1,
      name: 'Ragi Jelly Cake',
      emoji: '🍰',
      gradient: 'from-orange-300 via-orange-400 to-red-400',
      time: '20 mins',
      age: 'Age 2+',
      description: 'Delicious finger millet cake made with jaggery and pure ghee. Perfect for strong bones!',
      servings: '4-6 pieces',
      difficulty: 'Easy',
      ingredients: [
        '1 cup ragi (finger millet) flour',
        '1/2 cup jaggery powder',
        '1/4 cup pure ghee',
        '1/2 cup milk',
        '1/4 tsp cardamom powder',
        '2 tbsp chopped nuts (cashews, almonds)',
        '1 tsp baking powder',
        'Pinch of salt'
      ],
      instructions: [
        'In a bowl, mix ragi flour, baking powder, cardamom powder, and salt.',
        'In another bowl, melt jaggery with 2 tbsp water on low heat until it dissolves.',
        'Add melted ghee to the jaggery syrup and mix well.',
        'Gradually add the ragi flour mixture to the wet ingredients, alternating with milk.',
        'Mix until you get a smooth batter (not too thick or thin).',
        'Add chopped nuts and mix gently.',
        'Pour into a greased cake tin or mold.',
        'Steam for 15-20 minutes or until a toothpick comes out clean.',
        'Let it cool for 5 minutes, then cut into fun shapes!',
        'Serve warm or at room temperature.'
      ],
      nutritionPerServing: {
        calories: '180',
        protein: '4g',
        carbs: '28g',
        fat: '6g',
        fiber: '3g',
        calcium: '50mg'
      },
      benefits: [
        'Rich in calcium for strong bones and teeth',
        'High in iron, helps prevent anemia',
        'Good source of dietary fiber for digestion',
        'Natural sweetness from jaggery (no refined sugar)',
        'Finger millet is a superfood for growing children'
      ],
      tips: [
        'Use fresh ragi flour for best results',
        'Don\'t overmix the batter to keep it light and fluffy',
        'You can add raisins or dates for extra sweetness',
        'Store in an airtight container for up to 3 days'
      ]
    },
    {
      id: 2,
      name: 'Whole Wheat Biscuits',
      emoji: '🍪',
      gradient: 'from-amber-300 via-amber-400 to-yellow-400',
      time: '25 mins',
      age: 'Age 1+',
      description: 'Nutritious homemade biscuits with zero refined sugar. Crunchy, tasty, and wholesome!',
      servings: '12-15 biscuits',
      difficulty: 'Easy',
      ingredients: [
        '1.5 cups whole wheat flour',
        '1/4 cup pure ghee or butter',
        '1/4 cup powdered jaggery',
        '2-3 tbsp milk',
        '1/4 tsp cardamom powder',
        '1/4 tsp baking powder',
        'Pinch of salt',
        '1 tbsp sesame seeds (optional)'
      ],
      instructions: [
        'Preheat oven to 180°C (350°F) or prepare a heavy-bottomed pan for stovetop baking.',
        'In a bowl, mix whole wheat flour, baking powder, cardamom powder, and salt.',
        'Add ghee/butter and mix with your fingers until it resembles breadcrumbs.',
        'Add powdered jaggery and mix well.',
        'Gradually add milk, 1 tbsp at a time, to form a firm dough.',
        'Roll out the dough to 1/4 inch thickness on a floured surface.',
        'Cut into desired shapes using cookie cutters.',
        'Sprinkle sesame seeds on top and press gently.',
        'Bake for 15-18 minutes until golden brown, or cook on stovetop (covered pan, low heat, 8-10 mins each side).',
        'Cool completely before storing in an airtight container.'
      ],
      nutritionPerServing: {
        calories: '85',
        protein: '2g',
        carbs: '12g',
        fat: '3.5g',
        fiber: '1.5g',
        iron: '0.8mg'
      },
      benefits: [
        'No refined sugar or maida (all-purpose flour)',
        'Whole wheat provides sustained energy',
        'Good source of B vitamins',
        'Easy to digest and perfect for teething babies',
        'Healthy fats from ghee support brain development'
      ],
      tips: [
        'Don\'t make the dough too soft or biscuits will spread',
        'Prick with fork before baking to prevent puffing',
        'Store in airtight container - stays fresh for 2 weeks',
        'Great for lunchbox snacks!'
      ]
    },
    {
      id: 3,
      name: 'Golden Milk Smoothie',
      emoji: '🥛',
      gradient: 'from-yellow-300 via-yellow-400 to-orange-300',
      time: '10 mins',
      age: 'Age 3+',
      description: 'Turmeric-infused milk smoothie with natural ingredients. Immunity booster for your little one!',
      servings: '2 glasses',
      difficulty: 'Very Easy',
      ingredients: [
        '2 cups warm milk',
        '1/2 tsp turmeric powder',
        '1/4 tsp cinnamon powder',
        'Pinch of black pepper',
        '1 tbsp honey or 2 dates (pitted)',
        '1 banana (optional, for creaminess)',
        '1/4 tsp cardamom powder',
        'Few saffron strands (optional)',
        'Chopped nuts for topping'
      ],
      instructions: [
        'Warm the milk in a saucepan (don\'t boil).',
        'Add turmeric powder, cinnamon, black pepper, and cardamom.',
        'If using dates, soak them in warm water for 5 minutes, then blend with a little milk.',
        'Add honey or date paste to the milk and stir well.',
        'For extra creaminess, blend with banana.',
        'Add saffron strands if using.',
        'Pour into glasses while warm.',
        'Top with finely chopped nuts.',
        'Serve immediately while warm.'
      ],
      nutritionPerServing: {
        calories: '150',
        protein: '8g',
        carbs: '20g',
        fat: '4g',
        calcium: '300mg',
        vitaminD: '2.5mcg'
      },
      benefits: [
        'Turmeric is a powerful anti-inflammatory and immunity booster',
        'Black pepper enhances curcumin absorption by 2000%',
        'Rich in calcium for bone development',
        'Promotes better sleep when given at bedtime',
        'Helps fight cold and cough naturally'
      ],
      tips: [
        'Always add a pinch of black pepper with turmeric for maximum benefits',
        'Don\'t give honey to children under 1 year old',
        'You can make it cold by using chilled milk and blending with ice',
        'Add a pinch of nutmeg for better sleep'
      ]
    }
  ]

  const sampleMealPlan = {
    title: 'Weekly Nutrition Plan',
    subtitle: 'For 2-3 Year Old Child',
    icon: '📅',
    description: 'A complete week of balanced, nutritious meals designed by our expert nutritionists for optimal growth and development.',
    weekPlan: [
      {
        day: 'Monday',
        emoji: '🌅',
        meals: [
          { type: 'Breakfast', recipe: recipes[0], meal: 'Ragi Jelly Cake + Banana' },
          { type: 'Snack', recipe: null, meal: 'Apple slices with yogurt' },
          { type: 'Lunch', recipe: recipes[1], meal: 'Whole Wheat Biscuits + Vegetable Curry' },
          { type: 'Evening', recipe: null, meal: 'Carrot & Cucumber sticks' },
          { type: 'Dinner', recipe: recipes[2], meal: 'Golden Milk Smoothie + Soft Rice' }
        ]
      },
      {
        day: 'Tuesday',
        emoji: '⭐',
        meals: [
          { type: 'Breakfast', recipe: recipes[1], meal: 'Whole Wheat Biscuits + Milk' },
          { type: 'Snack', recipe: null, meal: 'Orange segments' },
          { type: 'Lunch', recipe: null, meal: 'Quinoa Khichdi + Ghee' },
          { type: 'Evening', recipe: null, meal: 'Banana chips' },
          { type: 'Dinner', recipe: recipes[2], meal: 'Golden Milk + Soft Roti' }
        ]
      },
      {
        day: 'Wednesday',
        emoji: '🌞',
        meals: [
          { type: 'Breakfast', recipe: recipes[2], meal: 'Golden Milk Smoothie + Oats' },
          { type: 'Snack', recipe: null, meal: 'Mango slices' },
          { type: 'Lunch', recipe: recipes[0], meal: 'Ragi Jelly Cake + Dal' },
          { type: 'Evening', recipe: null, meal: 'Boiled egg + Toast' },
          { type: 'Dinner', recipe: recipes[1], meal: 'Whole Wheat Biscuits + Vegetable Soup' }
        ]
      },
      {
        day: 'Thursday',
        emoji: '🎯',
        meals: [
          { type: 'Breakfast', recipe: recipes[0], meal: 'Ragi Jelly Cake + Berries' },
          { type: 'Snack', recipe: null, meal: 'Papaya chunks' },
          { type: 'Lunch', recipe: recipes[2], meal: 'Golden Milk + Khichdi' },
          { type: 'Evening', recipe: null, meal: 'Cheese cubes + Cucumber' },
          { type: 'Dinner', recipe: recipes[1], meal: 'Whole Wheat Biscuits + Gravy' }
        ]
      },
      {
        day: 'Friday',
        emoji: '✨',
        meals: [
          { type: 'Breakfast', recipe: recipes[1], meal: 'Whole Wheat Biscuits + Fresh Juice' },
          { type: 'Snack', recipe: null, meal: 'Guava slices' },
          { type: 'Lunch', recipe: recipes[0], meal: 'Ragi Jelly Cake + Mixed Vegetables' },
          { type: 'Evening', recipe: null, meal: 'Poha or Flattened Rice' },
          { type: 'Dinner', recipe: recipes[2], meal: 'Golden Milk + Soft Noodles' }
        ]
      },
      {
        day: 'Saturday',
        emoji: '🎉',
        meals: [
          { type: 'Breakfast', recipe: recipes[2], meal: 'Golden Milk + Semolina Halwa' },
          { type: 'Snack', recipe: null, meal: 'Watermelon cubes' },
          { type: 'Lunch', recipe: recipes[1], meal: 'Whole Wheat Biscuits + Paneer Curry' },
          { type: 'Evening', recipe: null, meal: 'Mixed dry fruits' },
          { type: 'Dinner', recipe: recipes[0], meal: 'Ragi Jelly Cake + Mild Curry' }
        ]
      },
      {
        day: 'Sunday',
        emoji: '🌈',
        meals: [
          { type: 'Breakfast', recipe: recipes[0], meal: 'Ragi Jelly Cake + Pomegranate' },
          { type: 'Snack', recipe: null, meal: 'Sweet Potato cubes' },
          { type: 'Lunch', recipe: recipes[2], meal: 'Golden Milk + Rice & Lentils' },
          { type: 'Evening', recipe: null, meal: 'Puffed rice snack' },
          { type: 'Dinner', recipe: recipes[1], meal: 'Whole Wheat Biscuits + Light Soup' }
        ]
      }
    ],
    keyNutrients: [
      { nutrient: 'Protein', amount: '20-25g', icon: '💪', color: 'from-red-100 to-red-200' },
      { nutrient: 'Calcium', amount: '600-800mg', icon: '🦴', color: 'from-blue-100 to-blue-200' },
      { nutrient: 'Iron', amount: '8-10mg', icon: '⚡', color: 'from-yellow-100 to-yellow-200' },
      { nutrient: 'Fiber', amount: '15-20g', icon: '🥬', color: 'from-green-100 to-green-200' }
    ],
    notes: [
      '✓ All recipes use natural ingredients with no added sugar or refined flour',
      '✓ Meals are age-appropriate and easy to digest',
      '✓ Portions are suitable for 2-3 year olds',
      '✓ Include variety to introduce new tastes and prevent food monotony',
      '✓ Always supervise eating and cut food into age-appropriate sizes',
      '✓ Consult your pediatrician before introducing new ingredients'
    ]
  }

  // Admin: Approve/Reject Nutritionist
  const handleApproveNutritionist = (nutritionistId) => {
    const updatedNutritionists = nutritionists.map(n =>
      n.id === nutritionistId ? { ...n, status: 'active' } : n
    )
    setNutritionists(updatedNutritionists)
  }

  const handleRejectNutritionist = (nutritionistId) => {
    const updatedNutritionists = nutritionists.filter(n => n.id !== nutritionistId)
    setNutritionists(updatedNutritionists)
  }

  // Admin: Suspend/Activate User
  const handleToggleUserStatus = (userId) => {
    const updatedUsers = users.map(u =>
      u.id === userId ? { ...u, status: u.status === 'active' ? 'suspended' : 'active' } : u
    )
    setUsers(updatedUsers)
  }

  // Admin: Calculate System Analytics
  const getSystemAnalytics = () => {
    const totalUsers = users.length
    const activeUsers = users.filter(u => u.status === 'active').length
    const totalNutritionists = nutritionists.filter(n => n.status === 'active').length
    const pendingNutritionists = nutritionists.filter(n => n.status === 'pending').length
    const totalChildren = users.reduce((sum, u) => sum + (u.children || 0), 0) + children.length
    const totalPatients = patients.reduce((sum, p) => sum + (p.foodIntakeHistory?.length || 0), 0)
    const totalMealPlans = patients.reduce((sum, p) => sum + (p.mealPlans?.length || 0), 0)

    return {
      totalUsers,
      activeUsers,
      totalNutritionists,
      pendingNutritionists,
      totalChildren,
      totalPatients,
      totalMealPlans
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {/* NAVBAR - Always visible */}
      <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <span className="text-3xl">🥗</span>
            <span className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              Nutrilicious
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-10 items-center">
            <a href="#home" onClick={() => {setShowLoginModal(false); setShowRegisterModal(false);}} className="text-gray-600 hover:text-green-600 font-medium transition duration-300">Home</a>
            <a href="#recipes" onClick={() => {setShowLoginModal(false); setShowRegisterModal(false);}} className="text-gray-600 hover:text-green-600 font-medium transition duration-300">Recipes</a>
            <a href="#experts" onClick={() => {setShowLoginModal(false); setShowRegisterModal(false);}} className="text-gray-600 hover:text-green-600 font-medium transition duration-300">Experts</a>
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex gap-3 items-center">
            {isLoggedIn ? (
              <>
                <span className="text-gray-600 font-medium">Welcome, {userType}!</span>
                <button
                  onClick={handleLogout}
                  className="bg-gradient-to-r from-red-500 to-red-600 text-white px-6 py-2.5 rounded-full hover:shadow-lg hover:shadow-red-200 transition duration-300 font-semibold text-sm"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <button 
                  onClick={() => {
                    setShowLoginModal(true)
                    setLoginType(null)
                  }}
                  className="text-green-600 px-6 py-2.5 rounded-full hover:bg-green-50 transition duration-300 font-semibold text-sm border border-green-600"
                >
                  Login
                </button>
                <button 
                  onClick={() => {
                    setShowRegisterModal(true)
                    setRegisterType(null)
                  }}
                  className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-2.5 rounded-full hover:shadow-lg hover:shadow-green-200 transition duration-300 font-semibold text-sm"
                >
                  Register
                </button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-gray-700 text-2xl"
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 py-4 px-4">
            <div className="flex flex-col gap-3">
              <a href="#home" onClick={() => {setMobileMenuOpen(false); setShowLoginModal(false); setShowRegisterModal(false);}} className="text-gray-600 hover:text-green-600 font-medium py-2">Home</a>
              <a href="#recipes" onClick={() => {setMobileMenuOpen(false); setShowLoginModal(false); setShowRegisterModal(false);}} className="text-gray-600 hover:text-green-600 font-medium py-2">Recipes</a>
              <a href="#experts" onClick={() => {setMobileMenuOpen(false); setShowLoginModal(false); setShowRegisterModal(false);}} className="text-gray-600 hover:text-green-600 font-medium py-2">Experts</a>
              <button 
                onClick={() => {
                  setShowLoginModal(true)
                  setLoginType(null)
                  setMobileMenuOpen(false)
                }}
                className="text-green-600 px-4 py-2.5 rounded-full hover:bg-green-50 transition duration-300 font-semibold border border-green-600 w-full"
              >
                Login
              </button>
              <button 
                onClick={() => {
                  setShowRegisterModal(true)
                  setRegisterType(null)
                  setMobileMenuOpen(false)
                }}
                className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-4 py-2.5 rounded-full hover:shadow-lg transition duration-300 font-semibold w-full"
              >
                Register
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* LOGIN MODAL */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex items-center justify-center p-4" onClick={() => setShowLoginModal(false)}>
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden animate-in fade-in zoom-in duration-300 relative" onClick={(e) => e.stopPropagation()}>
            {/* Close Button */}
            <button
              onClick={() => setShowLoginModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl"
            >
              ✕
            </button>

            {!loginType ? (
              // User Type Selection
              <div className="p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-2 text-center">Welcome Back</h2>
                <p className="text-gray-600 text-center mb-8">Choose your account type to login</p>
                
                <div className="space-y-4">
                  {/* Parent Login */}
                  <button
                    onClick={() => setLoginType('parent')}
                    className="w-full p-4 border-2 border-green-200 hover:border-green-600 hover:bg-green-50 rounded-xl transition duration-300 text-left group"
                  >
                    <div className="text-3xl mb-2">👨‍👩‍👧‍👦</div>
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-green-600">Parent</h3>
                    <p className="text-sm text-gray-600">Access meal plans for your children</p>
                  </button>

                  {/* Nutritionist Login */}
                  <button
                    onClick={() => setLoginType('nutritionist')}
                    className="w-full p-4 border-2 border-blue-200 hover:border-blue-600 hover:bg-blue-50 rounded-xl transition duration-300 text-left group"
                  >
                    <div className="text-3xl mb-2">👨‍⚕️</div>
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600">Nutritionist</h3>
                    <p className="text-sm text-gray-600">Verify and manage meal plans</p>
                  </button>

                  {/* Admin Login */}
                  <button
                    onClick={() => setLoginType('admin')}
                    className="w-full p-4 border-2 border-purple-200 hover:border-purple-600 hover:bg-purple-50 rounded-xl transition duration-300 text-left group"
                  >
                    <div className="text-3xl mb-2">⚙️</div>
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-purple-600">Admin</h3>
                    <p className="text-sm text-gray-600">Manage platform and users</p>
                  </button>
                </div>

                <button
                  onClick={() => setShowLoginModal(false)}
                  className="w-full mt-6 py-2 text-gray-600 hover:text-gray-900 font-medium"
                >
                  Close
                </button>
              </div>
            ) : (
              // Login Form
              <div className="p-8">
                <button
                  onClick={() => setLoginType(null)}
                  className="text-gray-600 hover:text-gray-900 mb-6 font-medium"
                >
                  ← Back
                </button>

                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  {loginType === 'parent' && 'Parent Login'}
                  {loginType === 'nutritionist' && 'Nutritionist Login'}
                  {loginType === 'admin' && 'Admin Login'}
                </h2>

                <form className="space-y-4" onSubmit={(e) => {
                  e.preventDefault()
                  const formData = new FormData(e.target)
                  handleLogin(formData.get('email'), formData.get('password'), loginType)
                }}>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      placeholder="your@email.com"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                    <input
                      type="password"
                      name="password"
                      placeholder="••••••••"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-2.5 rounded-lg hover:shadow-lg transition duration-300 font-semibold mt-6"
                  >
                    Login
                  </button>

                  <div className="text-center mt-4">
                    <span className="text-gray-600">Don't have an account? </span>
                    <button
                      type="button"
                      onClick={() => {
                        setShowLoginModal(false)
                        setShowRegisterModal(true)
                        setRegisterType(loginType)
                      }}
                      className="text-green-600 font-semibold hover:text-green-700"
                    >
                      Register
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      )}

      {/* REGISTER MODAL */}
      {showRegisterModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex items-center justify-center p-4" onClick={() => setShowRegisterModal(false)}>
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden animate-in fade-in zoom-in duration-300 relative" onClick={(e) => e.stopPropagation()}>
            {/* Close Button */}
            <button
              onClick={() => setShowRegisterModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl"
            >
              ✕
            </button>

            {!registerType ? (
              // User Type Selection
              <div className="p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-2 text-center">Create Account</h2>
                <p className="text-gray-600 text-center mb-8">Choose your account type to get started</p>
                
                <div className="space-y-4">
                  {/* Parent Register */}
                  <button
                    onClick={() => setRegisterType('parent')}
                    className="w-full p-4 border-2 border-green-200 hover:border-green-600 hover:bg-green-50 rounded-xl transition duration-300 text-left group"
                  >
                    <div className="text-3xl mb-2">👨‍👩‍👧‍👦</div>
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-green-600">Parent</h3>
                    <p className="text-sm text-gray-600">Create profiles for your children</p>
                  </button>

                  {/* Nutritionist Register */}
                  <button
                    onClick={() => setRegisterType('nutritionist')}
                    className="w-full p-4 border-2 border-blue-200 hover:border-blue-600 hover:bg-blue-50 rounded-xl transition duration-300 text-left group"
                  >
                    <div className="text-3xl mb-2">👨‍⚕️</div>
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600">Nutritionist</h3>
                    <p className="text-sm text-gray-600">Join our expert team</p>
                  </button>

                  {/* Admin Register */}
                  <button
                    onClick={() => setRegisterType('admin')}
                    className="w-full p-4 border-2 border-purple-200 hover:border-purple-600 hover:bg-purple-50 rounded-xl transition duration-300 text-left group"
                  >
                    <div className="text-3xl mb-2">⚙️</div>
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-purple-600">Admin</h3>
                    <p className="text-sm text-gray-600">Manage the platform</p>
                  </button>
                </div>

                <button
                  onClick={() => setShowRegisterModal(false)}
                  className="w-full mt-6 py-2 text-gray-600 hover:text-gray-900 font-medium"
                >
                  Close
                </button>
              </div>
            ) : (
              // Registration Form
              <div className="p-8">
                <button
                  onClick={() => setRegisterType(null)}
                  className="text-gray-600 hover:text-gray-900 mb-6 font-medium"
                >
                  ← Back
                </button>

                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  {registerType === 'parent' && 'Parent Registration'}
                  {registerType === 'nutritionist' && 'Nutritionist Registration'}
                  {registerType === 'admin' && 'Admin Registration'}
                </h2>

                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                    <input
                      type="text"
                      placeholder="Your Name"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input
                      type="email"
                      placeholder="your@email.com"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>

                  {registerType === 'nutritionist' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">License Number</label>
                      <input
                        type="text"
                        placeholder="Your license number"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      />
                    </div>
                  )}

                  {registerType === 'parent' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Number of Children</label>
                      <input
                        type="number"
                        min="1"
                        placeholder="How many children?"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      />
                    </div>
                  )}

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Confirm Password</label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-2.5 rounded-lg hover:shadow-lg transition duration-300 font-semibold mt-6"
                  >
                    Create Account
                  </button>

                  <div className="text-center mt-4">
                    <span className="text-gray-600">Already have an account? </span>
                    <button
                      type="button"
                      onClick={() => {
                        setShowRegisterModal(false)
                        setShowLoginModal(true)
                        setLoginType(registerType)
                      }}
                      className="text-green-600 font-semibold hover:text-green-700"
                    >
                      Login
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      )}

      {/* PARENT DASHBOARD OR MAIN CONTENT */}
      {isLoggedIn && userType === 'parent' ? (
        // PARENT DASHBOARD VIEW
        <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 py-12 px-4">
          <div className="max-w-7xl mx-auto">
            {/* Dashboard Header */}
            <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
              <div className="flex justify-between items-center flex-wrap gap-4">
                <div>
                  <h1 className="text-4xl font-bold text-gray-900 mb-2">Parent Dashboard</h1>
                  <p className="text-gray-600">Manage your children's nutrition and meal plans</p>
                </div>
                <button
                  onClick={() => setShowAddChildModal(true)}
                  className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-lg hover:shadow-lg transition duration-300 font-semibold"
                >
                  + Add Child
                </button>
              </div>
            </div>

            {/* Children List or Selected Child Dashboard */}
            {!selectedChild ? (
              // Show children list
              <div>
                {children.length === 0 ? (
                  <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
                    <div className="text-6xl mb-4">👶</div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">No children added yet</h2>
                    <p className="text-gray-600 mb-6">Start by adding your first child to create personalized meal plans</p>
                    <button
                      onClick={() => setShowAddChildModal(true)}
                      className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-3 rounded-lg hover:shadow-lg transition duration-300 font-semibold"
                    >
                      Add Your First Child
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {children.map((child) => (
                      <div
                        key={child.id}
                        onClick={() => setSelectedChild(child)}
                        className="bg-white rounded-2xl shadow-lg p-6 cursor-pointer hover:shadow-2xl transition duration-300 transform hover:-translate-y-1"
                      >
                        <div className="text-5xl mb-4">
                          {child.gender === 'male' ? '👦' : '👧'}
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{child.name}</h3>
                        <p className="text-gray-600 mb-4">Age: {child.age} years</p>
                        <div className="flex gap-2">
                          <span className="px-3 py-1 bg-green-100 text-green-700 text-sm rounded-full">
                            {child.gender === 'male' ? 'Boy' : 'Girl'}
                          </span>
                          {child.details && (
                            <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full">
                              Details Added
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              // Show selected child dashboard
              <div>
                <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
                  <div className="flex justify-between items-center flex-wrap gap-4">
                    <div className="flex items-center gap-4">
                      <div className="text-5xl">{selectedChild.gender === 'male' ? '👦' : '👧'}</div>
                      <div>
                        <h2 className="text-3xl font-bold text-gray-900">{selectedChild.name}</h2>
                        <p className="text-gray-600">Age: {selectedChild.age} years old</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setSelectedChild(null)}
                      className="px-6 py-2 border-2 border-gray-300 rounded-lg hover:border-gray-400 transition duration-300"
                    >
                      Back to List
                    </button>
                  </div>
                </div>

                {/* Dashboard Tabs */}
                <div className="flex gap-4 mb-8 border-b border-gray-200">
                  <button
                    onClick={() => setDashboardView('overview')}
                    className={`px-6 py-4 font-semibold transition duration-300 ${
                      dashboardView === 'overview'
                        ? 'text-green-600 border-b-2 border-green-600'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    📊 Overview
                  </button>
                  <button
                    onClick={() => setDashboardView('mealPlan')}
                    className={`px-6 py-4 font-semibold transition duration-300 ${
                      dashboardView === 'mealPlan'
                        ? 'text-green-600 border-b-2 border-green-600'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    📅 Meal Plans
                  </button>
                  <button
                    onClick={() => setDashboardView('history')}
                    className={`px-6 py-4 font-semibold transition duration-300 ${
                      dashboardView === 'history'
                        ? 'text-green-600 border-b-2 border-green-600'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    📝 Food History
                  </button>
                </div>

                {/* Overview Tab */}
                {dashboardView === 'overview' && (
                  <div className="space-y-6">
                    <div className="bg-white rounded-2xl shadow-lg p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-6">Today's Nutrition Progress</h3>
                      {selectedChild.details ? (
                        <div className="space-y-6">
                          {Object.entries(calculateProgress()).map(([nutrient, progress]) => (
                            <div key={nutrient}>
                              <div className="flex justify-between items-center mb-2">
                                <span className="font-semibold text-gray-700 capitalize">{nutrient}</span>
                                <span className="text-green-600 font-bold">{Math.round(progress)}%</span>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                                <div
                                  className="bg-gradient-to-r from-green-500 to-emerald-500 h-full transition-all duration-500"
                                  style={{ width: `${Math.min(progress, 100)}%` }}
                                ></div>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-8">
                          <p className="text-gray-600 mb-4">Add child details to see nutrition progress</p>
                          <button
                            onClick={() => setShowAddDetailsModal(true)}
                            className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-2 rounded-lg hover:shadow-lg transition duration-300"
                          >
                            Add Details
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="bg-white rounded-2xl shadow-lg p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-6">Child Information</h3>
                      {selectedChild.details ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <p className="text-gray-600 text-sm">Height</p>
                            <p className="text-2xl font-bold text-gray-900">{selectedChild.details.height} cm</p>
                          </div>
                          <div>
                            <p className="text-gray-600 text-sm">Weight</p>
                            <p className="text-2xl font-bold text-gray-900">{selectedChild.details.weight} kg</p>
                          </div>
                          <div>
                            <p className="text-gray-600 text-sm">Dietary Preference</p>
                            <p className="text-lg font-semibold text-gray-900 capitalize">{selectedChild.details.dietaryPreference}</p>
                          </div>
                          <div>
                            <p className="text-gray-600 text-sm">Allergies</p>
                            <p className="text-lg font-semibold text-gray-900">
                              {selectedChild.details.allergies.length > 0 ? selectedChild.details.allergies.join(', ') : 'None'}
                            </p>
                          </div>
                        </div>
                      ) : (
                        <p className="text-gray-600">No details added yet. Click "Add Details" to get started.</p>
                      )}
                    </div>

                    <button
                      onClick={() => setShowAddMealModal(true)}
                      className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-4 rounded-lg hover:shadow-lg transition duration-300 font-semibold text-lg"
                    >
                      + Log Meal Today
                    </button>
                  </div>
                )}

                {/* Meal Plans Tab */}
                {dashboardView === 'mealPlan' && (
                  <div className="bg-white rounded-2xl shadow-lg p-6">
                    {selectedChild.mealPlans && selectedChild.mealPlans.length > 0 ? (
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-6">Weekly Meal Plan</h3>
                        <div className="space-y-4">
                          {selectedChild.mealPlans[0].meals.map((dayPlan, idx) => (
                            <div key={idx} className="border border-gray-200 rounded-lg p-4">
                              <h4 className="font-bold text-gray-900 mb-3">{dayPlan.day}</h4>
                              <div className="space-y-2 text-sm">
                                <p><span className="font-semibold">🌅 Breakfast:</span> {dayPlan.breakfast.name} ({dayPlan.breakfast.calories} cal)</p>
                                <p><span className="font-semibold">🍽️ Lunch:</span> {dayPlan.lunch.name} ({dayPlan.lunch.calories} cal)</p>
                                <p><span className="font-semibold">🍎 Snack:</span> {dayPlan.snack.name} ({dayPlan.snack.calories} cal)</p>
                                <p><span className="font-semibold">🌙 Dinner:</span> {dayPlan.dinner.name} ({dayPlan.dinner.calories} cal)</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="text-center py-12">
                        <p className="text-gray-600 mb-4">No meal plans yet. Add child details to generate a plan!</p>
                        <button
                          onClick={() => setShowAddDetailsModal(true)}
                          className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-2 rounded-lg hover:shadow-lg transition duration-300"
                        >
                          Add Details & Generate Plan
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {/* Food History Tab */}
                {dashboardView === 'history' && (
                  <div className="bg-white rounded-2xl shadow-lg p-6">
                    {selectedChild.foodIntakeHistory && selectedChild.foodIntakeHistory.length > 0 ? (
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-6">Food Intake History</h3>
                        <div className="space-y-4">
                          {selectedChild.foodIntakeHistory.map((entry) => (
                            <div key={entry.id} className="border border-gray-200 rounded-lg p-4">
                              <div className="flex justify-between items-start mb-2">
                                <div>
                                  <h4 className="font-bold text-gray-900">{entry.date}</h4>
                                  <p className="text-sm text-gray-600 capitalize">{entry.mealType}</p>
                                </div>
                                <span className="text-sm font-semibold text-green-600">{entry.nutrition.calories} cal</span>
                              </div>
                              <p className="text-sm text-gray-700">
                                {entry.items.map(item => item.name).join(', ')}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="text-center py-12">
                        <p className="text-gray-600">No meals logged yet. Start tracking your child's nutrition!</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      ) : isLoggedIn && userType === 'nutritionist' ? (
        // NUTRITIONIST DASHBOARD VIEW
        <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 py-12 px-4">
          <div className="max-w-7xl mx-auto">
            {/* Nutritionist Dashboard Header */}
            <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
              <div className="flex justify-between items-center flex-wrap gap-4">
                <div>
                  <h1 className="text-4xl font-bold text-gray-900 mb-2">Nutritionist Dashboard</h1>
                  <p className="text-gray-600">Manage your patients' nutrition and meal plans</p>
                </div>
                <div className="flex gap-3">
                  <div className="bg-gradient-to-r from-green-100 to-emerald-100 px-6 py-3 rounded-full">
                    <p className="text-sm text-gray-600">Total Patients</p>
                    <p className="text-2xl font-bold text-green-600">{patients.length}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
              <div className="flex gap-4 overflow-x-auto">
                <button
                  onClick={() => setNutritionistView('patients')}
                  className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 whitespace-nowrap ${
                    nutritionistView === 'patients'
                      ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  👥 Patients
                </button>
                <button
                  onClick={() => setNutritionistView('mealPlans')}
                  className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 whitespace-nowrap ${
                    nutritionistView === 'mealPlans'
                      ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  🍽️ Meal Plans
                </button>
                <button
                  onClick={() => setNutritionistView('progress')}
                  className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 whitespace-nowrap ${
                    nutritionistView === 'progress'
                      ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  📊 Progress Tracking
                </button>
              </div>
            </div>

            {/* Patients View */}
            {nutritionistView === 'patients' && (
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">My Patients</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {patients.map(patient => (
                    <div
                      key={patient.id}
                      onClick={() => {
                        setSelectedPatient(patient)
                        setNutritionistView('mealPlans')
                      }}
                      className="p-6 rounded-xl border-2 border-gray-200 hover:border-green-300 hover:shadow-lg cursor-pointer transition-all duration-300"
                    >
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center text-3xl text-white">
                          {patient.gender === 'male' ? '👦' : '👧'}
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-gray-900">{patient.name}</h3>
                          <p className="text-gray-600 text-sm">{patient.age} years old</p>
                          <p className="text-gray-500 text-xs">Parent: {patient.parentName}</p>
                        </div>
                      </div>
                      <div className="space-y-2 text-sm">
                        <p className="text-gray-600">Height: {patient.details.height} cm</p>
                        <p className="text-gray-600">Weight: {patient.details.weight} kg</p>
                        <p className="text-gray-600">Diet: {patient.details.dietaryPreference}</p>
                        {patient.details.allergies.length > 0 && (
                          <p className="text-red-600">⚠️ Allergies: {patient.details.allergies.join(', ')}</p>
                        )}
                        <div className="pt-3 mt-3 border-t border-gray-200">
                          <p className="text-green-600 font-semibold">
                            {patient.mealPlans.length} Meal Plan(s)
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Meal Plans View */}
            {nutritionistView === 'mealPlans' && selectedPatient && (
              <div className="space-y-8">
                <div className="bg-white rounded-2xl shadow-lg p-8">
                  <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">Meal Plans for {selectedPatient.name}</h2>
                      <p className="text-gray-600">{selectedPatient.age} years • {selectedPatient.details.dietaryPreference}</p>
                    </div>
                    <button
                      onClick={() => setShowCreateMealPlanModal(true)}
                      className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-full hover:shadow-lg transition duration-300 font-semibold"
                    >
                      ➕ Create New Meal Plan
                    </button>
                  </div>

                  {selectedPatient.mealPlans && selectedPatient.mealPlans.length > 0 ? (
                    <div className="space-y-6">
                      {selectedPatient.mealPlans.map(plan => (
                        <div key={plan.id} className="border border-green-200 rounded-xl p-6 bg-green-50">
                          <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-bold text-gray-900">Week of {plan.weekStart}</h3>
                          </div>
                          <div className="space-y-4">
                            {plan.meals.map((dayPlan, idx) => (
                              <div key={idx} className="bg-white rounded-lg p-6 shadow-sm">
                                <div className="flex justify-between items-center mb-4">
                                  <h4 className="text-lg font-bold text-gray-900">{dayPlan.day}</h4>
                                  <button
                                    onClick={() => {
                                      setEditingMealDay(dayPlan)
                                      setShowEditMealPlanModal(true)
                                    }}
                                    className="text-green-600 hover:text-green-700 font-semibold text-sm"
                                  >
                                    ✏️ Edit
                                  </button>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                  {['breakfast', 'lunch', 'snack', 'dinner'].map(mealType => (
                                    <div key={mealType} className="bg-green-50 rounded-lg p-4">
                                      <h5 className="font-semibold text-gray-700 capitalize mb-2">{mealType}</h5>
                                      <p className="text-gray-900 font-medium mb-2">{dayPlan[mealType].name}</p>
                                      <div className="text-sm text-gray-600 space-y-1">
                                        <p>🔥 {dayPlan[mealType].calories} cal</p>
                                        <p>💪 Protein: {dayPlan[mealType].protein}</p>
                                        <p>🥛 Calcium: {dayPlan[mealType].calcium}</p>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <p className="text-gray-600 mb-4">No meal plans created yet for this patient</p>
                      <button
                        onClick={() => setShowCreateMealPlanModal(true)}
                        className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-full hover:shadow-lg transition duration-300 font-semibold"
                      >
                        Create First Meal Plan
                      </button>
                    </div>
                  )}
                </div>

                {/* Patient Details Card */}
                <div className="bg-white rounded-2xl shadow-lg p-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Patient Details</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-gray-600 text-sm">Height</p>
                      <p className="text-gray-900 font-semibold">{selectedPatient.details.height} cm</p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm">Weight</p>
                      <p className="text-gray-900 font-semibold">{selectedPatient.details.weight} kg</p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm">Dietary Preference</p>
                      <p className="text-gray-900 font-semibold capitalize">{selectedPatient.details.dietaryPreference}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm">Allergies</p>
                      <p className="text-gray-900 font-semibold">{selectedPatient.details.allergies.length > 0 ? selectedPatient.details.allergies.join(', ') : 'None'}</p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-gray-600 text-sm">Medical Conditions</p>
                      <p className="text-gray-900 font-semibold">{selectedPatient.details.medicalConditions}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Progress Tracking View */}
            {nutritionistView === 'progress' && (
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Patient Progress Tracking</h2>
                <div className="space-y-6">
                  {patients.map(patient => {
                    const progress = calculateProgressForPatient(patient)
                    const hasData = patient.foodIntakeHistory.length > 0
                    return (
                      <div key={patient.id} className="border border-gray-200 rounded-xl p-6">
                        <div className="flex justify-between items-center mb-4 flex-wrap gap-4">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center text-2xl text-white">
                              {patient.gender === 'male' ? '👦' : '👧'}
                            </div>
                            <div>
                              <h3 className="text-lg font-bold text-gray-900">{patient.name}</h3>
                              <p className="text-gray-600 text-sm">{patient.age} years old</p>
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              setSelectedPatient(patient)
                              setNutritionistView('mealPlans')
                            }}
                            className="text-green-600 hover:text-green-700 font-semibold text-sm"
                          >
                            View Details →
                          </button>
                        </div>
                        {hasData ? (
                          <div className="space-y-3">
                            {Object.entries(progress).map(([key, value]) => (
                              <div key={key}>
                                <div className="flex justify-between mb-1">
                                  <span className="text-sm font-medium text-gray-700 capitalize">{key}</span>
                                  <span className="text-sm text-green-600 font-bold">{Math.round(value)}%</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                                  <div
                                    className="bg-gradient-to-r from-green-500 to-emerald-500 h-full rounded-full transition-all duration-500"
                                    style={{ width: `${value}%` }}
                                  ></div>
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className="text-gray-500 text-center py-4">No food intake data logged yet</p>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {!selectedPatient && nutritionistView === 'mealPlans' && (
              <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
                <div className="text-6xl mb-6">👥</div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Select a Patient</h2>
                <p className="text-gray-600 mb-8">Choose a patient from the Patients tab to manage their meal plans</p>
                <button
                  onClick={() => setNutritionistView('patients')}
                  className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-4 rounded-full hover:shadow-lg transition duration-300 font-semibold text-lg"
                >
                  View Patients
                </button>
              </div>
            )}
          </div>
        </div>
      ) : isLoggedIn && userType === 'admin' ? (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-cyan-50 py-12 px-4">
          <div className="max-w-7xl mx-auto">
            {/* Admin Dashboard Header */}
            <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
              <div className="flex justify-between items-center flex-wrap gap-4">
                <div>
                  <h1 className="text-4xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
                  <p className="text-gray-600">System management and oversight</p>
                </div>
                <div className="flex gap-3">
                  <div className="bg-gradient-to-r from-blue-100 to-indigo-100 px-6 py-3 rounded-full">
                    <p className="text-sm text-gray-600">Total Users</p>
                    <p className="text-2xl font-bold text-blue-600">{getSystemAnalytics().totalUsers}</p>
                  </div>
                  <div className="bg-gradient-to-r from-indigo-100 to-cyan-100 px-6 py-3 rounded-full">
                    <p className="text-sm text-gray-600">Nutritionists</p>
                    <p className="text-2xl font-bold text-indigo-600">{getSystemAnalytics().totalNutritionists}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
              <div className="flex gap-4 overflow-x-auto">
                <button
                  onClick={() => setAdminView('overview')}
                  className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 whitespace-nowrap ${
                    adminView === 'overview'
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  📊 Overview
                </button>
                <button
                  onClick={() => setAdminView('users')}
                  className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 whitespace-nowrap ${
                    adminView === 'users'
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  👥 Users
                </button>
                <button
                  onClick={() => setAdminView('nutritionists')}
                  className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 whitespace-nowrap ${
                    adminView === 'nutritionists'
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  🩺 Nutritionists
                </button>
                <button
                  onClick={() => setAdminView('analytics')}
                  className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 whitespace-nowrap ${
                    adminView === 'analytics'
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  📈 Analytics
                </button>
              </div>
            </div>

            {/* Overview View */}
            {adminView === 'overview' && (
              <div className="space-y-8">
                {/* Statistics Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-gray-600 text-sm mb-1">Total Users</p>
                        <p className="text-3xl font-bold text-gray-900">{getSystemAnalytics().totalUsers}</p>
                        <p className="text-green-600 text-sm mt-2">↑ {getSystemAnalytics().activeUsers} Active</p>
                      </div>
                      <div className="bg-blue-100 p-3 rounded-full">
                        <span className="text-2xl">👥</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-purple-500">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-gray-600 text-sm mb-1">Nutritionists</p>
                        <p className="text-3xl font-bold text-gray-900">{getSystemAnalytics().totalNutritionists}</p>
                        <p className="text-orange-600 text-sm mt-2">{getSystemAnalytics().pendingNutritionists} Pending</p>
                      </div>
                      <div className="bg-purple-100 p-3 rounded-full">
                        <span className="text-2xl">🩺</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-gray-600 text-sm mb-1">Total Children</p>
                        <p className="text-3xl font-bold text-gray-900">{getSystemAnalytics().totalChildren}</p>
                        <p className="text-gray-500 text-sm mt-2">Registered</p>
                      </div>
                      <div className="bg-green-100 p-3 rounded-full">
                        <span className="text-2xl">👶</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-indigo-500">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-gray-600 text-sm mb-1">Meal Plans</p>
                        <p className="text-3xl font-bold text-gray-900">{getSystemAnalytics().totalMealPlans}</p>
                        <p className="text-gray-500 text-sm mt-2">Created</p>
                      </div>
                      <div className="bg-indigo-100 p-3 rounded-full">
                        <span className="text-2xl">🍽️</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="bg-white rounded-2xl shadow-lg p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Activity</h2>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-lg">
                      <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">P</div>
                      <div className="flex-1">
                        <p className="text-gray-900 font-semibold">New parent registration</p>
                        <p className="text-gray-600 text-sm">Priya Kumar joined the platform</p>
                      </div>
                      <span className="text-gray-500 text-sm">2 hours ago</span>
                    </div>
                    <div className="flex items-center gap-4 p-4 bg-purple-50 rounded-lg">
                      <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold">N</div>
                      <div className="flex-1">
                        <p className="text-gray-900 font-semibold">Nutritionist approval pending</p>
                        <p className="text-gray-600 text-sm">Dr. Kavya Iyer awaiting approval</p>
                      </div>
                      <span className="text-gray-500 text-sm">5 hours ago</span>
                    </div>
                    <div className="flex items-center gap-4 p-4 bg-green-50 rounded-lg">
                      <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">M</div>
                      <div className="flex-1">
                        <p className="text-gray-900 font-semibold">New meal plan created</p>
                        <p className="text-gray-600 text-sm">Dr. Meera Singh created a plan for Aarav</p>
                      </div>
                      <span className="text-gray-500 text-sm">1 day ago</span>
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-white rounded-2xl shadow-lg p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <button
                      onClick={() => setAdminView('nutritionists')}
                      className="p-6 border-2 border-blue-200 rounded-xl hover:border-blue-400 hover:bg-blue-50 transition-all duration-300 text-left"
                    >
                      <div className="text-3xl mb-3">✅</div>
                      <h3 className="font-bold text-gray-900 mb-2">Approve Nutritionists</h3>
                      <p className="text-gray-600 text-sm">{getSystemAnalytics().pendingNutritionists} pending approval</p>
                    </button>
                    <button
                      onClick={() => setAdminView('users')}
                      className="p-6 border-2 border-indigo-200 rounded-xl hover:border-indigo-400 hover:bg-indigo-50 transition-all duration-300 text-left"
                    >
                      <div className="text-3xl mb-3">👥</div>
                      <h3 className="font-bold text-gray-900 mb-2">Manage Users</h3>
                      <p className="text-gray-600 text-sm">View and manage all users</p>
                    </button>
                    <button
                      onClick={() => setAdminView('analytics')}
                      className="p-6 border-2 border-cyan-200 rounded-xl hover:border-cyan-400 hover:bg-cyan-50 transition-all duration-300 text-left"
                    >
                      <div className="text-3xl mb-3">📊</div>
                      <h3 className="font-bold text-gray-900 mb-2">View Analytics</h3>
                      <p className="text-gray-600 text-sm">System-wide reports</p>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Users View */}
            {adminView === 'users' && (
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">User Management</h2>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b-2 border-gray-200">
                        <th className="text-left py-4 px-4 font-semibold text-gray-700">User</th>
                        <th className="text-left py-4 px-4 font-semibold text-gray-700">Email</th>
                        <th className="text-left py-4 px-4 font-semibold text-gray-700">Type</th>
                        <th className="text-left py-4 px-4 font-semibold text-gray-700">Children</th>
                        <th className="text-left py-4 px-4 font-semibold text-gray-700">Joined</th>
                        <th className="text-left py-4 px-4 font-semibold text-gray-700">Status</th>
                        <th className="text-left py-4 px-4 font-semibold text-gray-700">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map(user => (
                        <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center text-white font-bold">
                                {user.name.charAt(0)}
                              </div>
                              <span className="font-medium text-gray-900">{user.name}</span>
                            </div>
                          </td>
                          <td className="py-4 px-4 text-gray-600">{user.email}</td>
                          <td className="py-4 px-4">
                            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium capitalize">{user.type}</span>
                          </td>
                          <td className="py-4 px-4 text-gray-600">{user.children}</td>
                          <td className="py-4 px-4 text-gray-600">{user.joinedDate}</td>
                          <td className="py-4 px-4">
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                              user.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                            }`}>
                              {user.status}
                            </span>
                          </td>
                          <td className="py-4 px-4">
                            <button
                              onClick={() => handleToggleUserStatus(user.id)}
                              className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-300 ${
                                user.status === 'active'
                                  ? 'bg-red-100 text-red-700 hover:bg-red-200'
                                  : 'bg-green-100 text-green-700 hover:bg-green-200'
                              }`}
                            >
                              {user.status === 'active' ? 'Suspend' : 'Activate'}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Nutritionists View */}
            {adminView === 'nutritionists' && (
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Nutritionist Management</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {nutritionists.map(nutritionist => (
                    <div key={nutritionist.id} className="border-2 border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                          {nutritionist.name.split(' ')[1].charAt(0)}
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-gray-900">{nutritionist.name}</h3>
                          <p className="text-gray-600 text-sm">{nutritionist.specialization}</p>
                        </div>
                      </div>
                      <div className="space-y-2 mb-4">
                        <p className="text-gray-600 text-sm">📧 {nutritionist.email}</p>
                        <p className="text-gray-600 text-sm">👥 {nutritionist.patients} patients</p>
                        <p className="text-gray-600 text-sm">⭐ Rating: {nutritionist.rating}/5.0</p>
                        <p className="text-gray-600 text-sm">📅 Joined: {nutritionist.joinedDate}</p>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          nutritionist.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                        }`}>
                          {nutritionist.status}
                        </span>
                        {nutritionist.status === 'pending' && (
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleApproveNutritionist(nutritionist.id)}
                              className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-all duration-300 text-sm font-semibold"
                            >
                              ✓ Approve
                            </button>
                            <button
                              onClick={() => handleRejectNutritionist(nutritionist.id)}
                              className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-all duration-300 text-sm font-semibold"
                            >
                              ✕ Reject
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Analytics View */}
            {adminView === 'analytics' && (
              <div className="space-y-8">
                <div className="bg-white rounded-2xl shadow-lg p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">System Analytics</h2>
                  <div className="space-y-6">
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="font-semibold text-gray-700">User Engagement</span>
                        <span className="text-blue-600 font-bold">87%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                        <div className="bg-gradient-to-r from-blue-500 to-indigo-500 h-full rounded-full" style={{ width: '87%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="font-semibold text-gray-700">Meal Plan Completion Rate</span>
                        <span className="text-green-600 font-bold">73%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                        <div className="bg-gradient-to-r from-green-500 to-emerald-500 h-full rounded-full" style={{ width: '73%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="font-semibold text-gray-700">Nutritionist Response Time</span>
                        <span className="text-purple-600 font-bold">94%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                        <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-full rounded-full" style={{ width: '94%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="font-semibold text-gray-700">Average User Satisfaction</span>
                        <span className="text-indigo-600 font-bold">4.7/5.0</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                        <div className="bg-gradient-to-r from-indigo-500 to-cyan-500 h-full rounded-full" style={{ width: '94%' }}></div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-white rounded-2xl shadow-lg p-8">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Top Performing Nutritionists</h3>
                    <div className="space-y-4">
                      {nutritionists.filter(n => n.status === 'active').sort((a, b) => b.rating - a.rating).map((n, idx) => (
                        <div key={n.id} className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
                          <div className="flex items-center gap-3">
                            <span className="text-2xl font-bold text-purple-600">#{idx + 1}</span>
                            <div>
                              <p className="font-semibold text-gray-900">{n.name}</p>
                              <p className="text-gray-600 text-sm">{n.patients} patients</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-yellow-500 font-bold">⭐ {n.rating}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl shadow-lg p-8">
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Recent Signups</h3>
                    <div className="space-y-4">
                      {users.sort((a, b) => new Date(b.joinedDate) - new Date(a.joinedDate)).slice(0, 5).map(user => (
                        <div key={user.id} className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center text-white font-bold">
                              {user.name.charAt(0)}
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">{user.name}</p>
                              <p className="text-gray-600 text-sm capitalize">{user.type}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-gray-600 text-sm">{user.joinedDate}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        // MAIN WEBSITE CONTENT
        <>
      {/* HERO SECTION */}
      <section id="home" className="relative overflow-hidden py-24 px-4 sm:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-emerald-50 to-blue-50 -z-10"></div>
        <div className="absolute top-20 right-10 w-72 h-72 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -z-10 animate-pulse"></div>
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -z-10 animate-pulse"></div>
        
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-semibold mb-6">
            🌟 Welcome to Healthier Childhood
          </span>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            Personalized <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">Nutrition</span> for Your Child
          </h1>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
            AI-powered meal plans crafted by certified nutritionists and pediatricians. Give your child the gift of healthy eating habits that last a lifetime.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => {
                setShowRegisterModal(true)
                setRegisterType('parent')
              }}
              className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-4 rounded-full hover:shadow-xl hover:shadow-green-300 transition duration-300 font-bold text-lg">
              🚀 Get Started Now
            </button>
            <button 
              onClick={() => setSelectedSamplePlan(sampleMealPlan)}
              className="border-2 border-green-600 text-green-600 px-8 py-4 rounded-full hover:bg-green-50 transition duration-300 font-bold text-lg">
              📋 View Sample Plan
            </button>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm font-semibold mb-4">
              ✨ Simple Process
            </span>
            <h2 className="text-5xl font-bold text-gray-900 mb-4">How It Works in 3 Steps</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">Get personalized nutrition plans for your child in just minutes</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="group relative">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl blur opacity-0 group-hover:opacity-20 transition duration-300"></div>
              <div className="relative bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-2xl border border-blue-200 hover:border-blue-300 transition duration-300">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 text-white rounded-xl text-3xl mb-6">
                  👤
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Create Profile</h3>
                <p className="text-gray-700 leading-relaxed">
                  Tell us about your child's age, dietary preferences, and allergies in just 5 minutes.
                </p>
                <div className="mt-4 pt-4 border-t border-blue-200">
                  <p className="text-blue-600 font-semibold text-sm">Step 1</p>
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="group relative md:translate-y-6">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-600 to-green-600 rounded-2xl blur opacity-0 group-hover:opacity-20 transition duration-300"></div>
              <div className="relative bg-gradient-to-br from-emerald-50 to-emerald-100 p-8 rounded-2xl border border-emerald-200 hover:border-emerald-300 transition duration-300">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-600 text-white rounded-xl text-3xl mb-6">
                  🤖
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Get AI Plan</h3>
                <p className="text-gray-700 leading-relaxed">
                  Our intelligent AI generates personalized weekly meal plans verified by nutrition experts.
                </p>
                <div className="mt-4 pt-4 border-t border-emerald-200">
                  <p className="text-emerald-600 font-semibold text-sm">Step 2</p>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="group relative">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur opacity-0 group-hover:opacity-20 transition duration-300"></div>
              <div className="relative bg-gradient-to-br from-purple-50 to-purple-100 p-8 rounded-2xl border border-purple-200 hover:border-purple-300 transition duration-300">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-600 text-white rounded-xl text-3xl mb-6">
                  🍽️
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Cook & Track</h3>
                <p className="text-gray-700 leading-relaxed">
                  Follow easy, delicious recipes and track nutrition. Watch your child thrive every day!
                </p>
                <div className="mt-4 pt-4 border-t border-purple-200">
                  <p className="text-purple-600 font-semibold text-sm">Step 3</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED FUN RECIPES */}
      <section id="recipes" className=" mt-[20px] py-24 px-4 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-orange-100 text-orange-700 rounded-full text-sm font-semibold mb-4">
              🍳 Delicious Recipes
            </span>
            <h2 className="text-5xl font-bold text-gray-900 mb-4">Featured Fun Recipes</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">Designed by nutritionists, loved by kids</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Recipe Card 1 */}
            <div className="group overflow-hidden rounded-2xl bg-white shadow-md hover:shadow-2xl transition duration-300 transform hover:scale-105">
              <div className="relative h-52 bg-gradient-to-br from-orange-300 via-orange-400 to-red-400 flex items-center justify-center overflow-hidden">
                <span className="text-8xl group-hover:scale-110 transition duration-300">🍰</span>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Ragi Jelly Cake</h3>
                <p className="text-gray-600 mb-4 leading-relaxed text-sm">
                  Delicious finger millet cake made with jaggery and pure ghee. Perfect for strong bones!
                </p>
                <div className="flex gap-4 text-gray-600 mb-6 text-sm">
                  <span className="flex items-center gap-1">⏱️ 20 mins</span>
                  <span className="flex items-center gap-1">👧 Age 2+</span>
                </div>
                <button className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-lg hover:shadow-lg transition duration-300 font-semibold">
                  View Recipe →
                </button>
              </div>
            </div>

            {/* Recipe Card 2 */}
            <div className="group overflow-hidden rounded-2xl bg-white shadow-md hover:shadow-2xl transition duration-300 transform hover:scale-105">
              <div className="relative h-52 bg-gradient-to-br from-amber-300 via-amber-400 to-yellow-400 flex items-center justify-center overflow-hidden">
                <span className="text-8xl group-hover:scale-110 transition duration-300">🍪</span>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Whole Wheat Biscuits</h3>
                <p className="text-gray-600 mb-4 leading-relaxed text-sm">
                  Nutritious homemade biscuits with zero refined sugar. Crunchy, tasty, and wholesome!
                </p>
                <div className="flex gap-4 text-gray-600 mb-6 text-sm">
                  <span className="flex items-center gap-1">⏱️ 25 mins</span>
                  <span className="flex items-center gap-1">👶 Age 1+</span>
                </div>
                <button className="w-full bg-gradient-to-r from-amber-500 to-yellow-500 text-white py-3 rounded-lg hover:shadow-lg transition duration-300 font-semibold">
                  View Recipe →
                </button>
              </div>
            </div>

            {/* Recipe Card 3 */}
            <div className="group overflow-hidden rounded-2xl bg-white shadow-md hover:shadow-2xl transition duration-300 transform hover:scale-105">
              <div className="relative h-52 bg-gradient-to-br from-yellow-300 via-yellow-400 to-orange-300 flex items-center justify-center overflow-hidden">
                <span className="text-8xl group-hover:scale-110 transition duration-300">🥛</span>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Golden Milk Smoothie</h3>
                <p className="text-gray-600 mb-4 leading-relaxed text-sm">
                  Turmeric-infused milk smoothie with natural ingredients. Immunity booster for your little one!
                </p>
                <div className="flex gap-4 text-gray-600 mb-6 text-sm">
                  <span className="flex items-center gap-1">⏱️ 10 mins</span>
                  <span className="flex items-center gap-1">👧 Age 3+</span>
                </div>
                <button className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white py-3 rounded-lg hover:shadow-lg transition duration-300 font-semibold">
                  View Recipe →
                </button>
              </div>
            </div>
          </div>

          <div className="text-center mt-16">
            <button className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-4 rounded-full hover:shadow-xl hover:shadow-green-300 transition duration-300 font-bold text-lg">
              🍳 Explore All Recipes
            </button>
          </div>
        </div>
      </section>

      {/* TRUST SECTION */}
      <section id="experts" className="py-24 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-semibold mb-4">
              ✔️ Why Parents Trust Us
            </span>
            <h2 className="text-5xl font-bold text-gray-900 mb-4">Backed by Experts</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">Science-backed nutrition guidance you can trust</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {/* Trust Item 1 */}
            <div className="flex gap-6 p-6 rounded-xl bg-gradient-to-br from-green-50 to-green-100 border border-green-200 hover:border-green-300 transition duration-300">
              <div className="text-5xl flex-shrink-0">👨‍⚕️</div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Nutritionist Approved</h3>
                <p className="text-gray-700 leading-relaxed">
                  Every meal plan verified by certified nutritionists with 15+ years of expertise.
                </p>
              </div>
            </div>

            {/* Trust Item 2 */}
            <div className="flex gap-6 p-6 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 hover:border-blue-300 transition duration-300">
              <div className="text-5xl flex-shrink-0">👨‍⚕️</div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Pediatrician Guided</h3>
                <p className="text-gray-700 leading-relaxed">
                  All recommendations follow WHO and pediatric guidelines for optimal development.
                </p>
              </div>
            </div>

            {/* Trust Item 3 */}
            <div className="flex gap-6 p-6 rounded-xl bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200 hover:border-purple-300 transition duration-300">
              <div className="text-5xl flex-shrink-0">🤖</div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">AI Powered</h3>
                <p className="text-gray-700 leading-relaxed">
                  Smart algorithms learn preferences and improve recommendations over time.
                </p>
              </div>
            </div>
          </div>

          {/* Testimonials */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Testimonial 1 */}
            <div className="p-8 rounded-2xl bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 hover:border-green-300 transition duration-300">
              <div className="flex gap-1 mb-4">
                <span className="text-2xl">⭐</span>
                <span className="text-2xl">⭐</span>
                <span className="text-2xl">⭐</span>
                <span className="text-2xl">⭐</span>
                <span className="text-2xl">⭐</span>
              </div>
              <p className="text-gray-700 mb-4 italic text-lg leading-relaxed">
                "My daughter went from refusing vegetables to asking for them! Nutrilicious made healthy eating fun and stress-free for our family."
              </p>
              <div>
                <p className="font-bold text-gray-900">Priya Sharma</p>
                <p className="text-green-600 text-sm">Mother of 4-year-old</p>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="p-8 rounded-2xl bg-gradient-to-br from-blue-50 to-purple-50 border-2 border-blue-200 hover:border-blue-300 transition duration-300">
              <div className="flex gap-1 mb-4">
                <span className="text-2xl">⭐</span>
                <span className="text-2xl">⭐</span>
                <span className="text-2xl">⭐</span>
                <span className="text-2xl">⭐</span>
                <span className="text-2xl">⭐</span>
              </div>
              <p className="text-gray-700 mb-4 italic text-lg leading-relaxed">
                "As a pediatrician, I recommend Nutrilicious to all my patients. Science-backed, practical, and genuinely helpful for busy parents."
              </p>
              <div>
                <p className="font-bold text-gray-900">Dr. Ramesh Patel</p>
                <p className="text-blue-600 text-sm">Pediatrician, Mumbai</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className=" bg-green-500 relative overflow-hidden py-24 px-4">
        <div className="absolute inset-0 bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 -z-10"></div>
        <div className="absolute top-10 right-20 w-96 h-96 bg-white rounded-full mix-blend-multiply filter blur-3xl opacity-10 -z-10 animate-pulse"></div>
        
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold text-white mb-6 leading-tight">
            Ready to Transform Your Child's Nutrition?
          </h2>
          <p className="text-xl text-green-50 mb-12 opacity-95">
            Join 10,000+ families creating healthy, happy kids with personalized nutrition plans
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => {
                setShowRegisterModal(true)
                setRegisterType('parent')
              }}
              className="bg-white text-green-600 px-8 py-4 rounded-full hover:bg-green-50 transition duration-300 font-bold text-lg shadow-lg hover:shadow-xl">
              👧 Create Child Profile
            </button>
            <button 
              onClick={() => setSelectedSamplePlan(sampleMealPlan)}
              className="border-2 border-white text-white px-8 py-4 rounded-full hover:bg-white hover:bg-opacity-10 transition duration-300 font-bold text-lg">
              📋 Get Meal Plan Now
            </button>
          </div>
        </div>
      </section>

      {/* SAMPLE MEAL PLAN MODAL */}
      {selectedSamplePlan && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-start justify-center p-4 overflow-y-auto pt-20">
          <div className="bg-white rounded-3xl shadow-2xl max-w-5xl w-full my-8 relative mt-10">
            {/* Close Button */}
            <button
              onClick={() => setSelectedSamplePlan(null)}
              className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 text-3xl z-10 font-bold"
            >
              ✕
            </button>

            {/* Header */}
            <div className="bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 p-12 rounded-t-3xl text-white">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-6xl">{selectedSamplePlan.icon}</span>
              </div>
              <h2 className="text-4xl font-bold mb-2">{selectedSamplePlan.title}</h2>
              <p className="text-green-100 text-lg">{selectedSamplePlan.subtitle}</p>
              <p className="text-green-50 mt-4">{selectedSamplePlan.description}</p>
            </div>

            {/* Content */}
            <div className="p-8">
              
              {/* Key Nutrients */}
              <div className="mb-10">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <span>💡</span> Daily Nutrient Goals
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {selectedSamplePlan.keyNutrients.map((item, idx) => (
                    <div key={idx} className={`bg-gradient-to-br ${item.color} p-6 rounded-xl text-center border border-gray-200`}>
                      <div className="text-4xl mb-2">{item.icon}</div>
                      <p className="text-sm font-semibold text-gray-700">{item.nutrient}</p>
                      <p className="text-lg font-bold text-gray-900">{item.amount}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Weekly Plan */}
              <div className="mb-10">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <span>📅</span> 7-Day Meal Plan
                </h3>
                <div className="space-y-4">
                  {selectedSamplePlan.weekPlan.map((day, dayIdx) => (
                    <div key={dayIdx} className="border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition duration-300">
                      {/* Day Header */}
                      <div className="bg-gradient-to-r from-blue-100 to-cyan-100 p-4 border-b border-gray-200">
                        <button 
                          onClick={(e) => {
                            const mealsDiv = e.currentTarget.nextElementSibling
                            mealsDiv.classList.toggle('hidden')
                          }}
                          className="w-full text-left flex items-center justify-between cursor-pointer hover:opacity-80 transition"
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-2xl">{day.emoji}</span>
                            <h4 className="text-xl font-bold text-gray-900">{day.day}</h4>
                          </div>
                          <span className="text-gray-600">▼</span>
                        </button>
                      </div>

                      {/* Meals */}
                      <div className="p-4 bg-white">
                        <div className="space-y-3">
                          {day.meals.map((meal, mealIdx) => (
                            <div key={mealIdx} className="flex items-start gap-4 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                              <div className="flex-shrink-0">
                                <span className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">{meal.type}</span>
                              </div>
                              <div className="flex-grow">
                                <p className="text-gray-900 font-medium">{meal.meal}</p>
                                {meal.recipe && (
                                  <p className="text-sm text-gray-600 mt-1">📖 Contains: {meal.recipe.name}</p>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Important Notes */}
              <div className="mb-8 bg-blue-50 rounded-xl p-6 border border-blue-200">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <span>⚠️</span> Important Notes
                </h3>
                <ul className="space-y-2">
                  {selectedSamplePlan.notes.map((note, idx) => (
                    <li key={idx} className="text-gray-700 flex items-start gap-3">
                      <span className="text-green-600 font-bold">•</span>
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button
                  onClick={() => {
                    setSelectedSamplePlan(null)
                    setShowRegisterModal(true)
                    setRegisterType('parent')
                  }}
                  className="bg-gradient-to-r from-green-600 to-emerald-600 text-white py-4 rounded-xl hover:shadow-lg transition duration-300 font-semibold text-lg"
                >
                  👧 Create Your Child's Plan
                </button>
                <button
                  onClick={() => setSelectedSamplePlan(null)}
                  className="border-2 border-gray-300 text-gray-700 py-4 rounded-xl hover:border-green-600 hover:text-green-600 transition duration-300 font-semibold text-lg"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-300 py-16 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🥗</span>
              <h3 className="text-white font-bold text-lg">Nutrilicious</h3>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Making personalized nutrition accessible to every child. Healthy habits start here.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-wider">Product</h4>
            <ul className="text-sm space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">How It Works</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">Recipes</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">Meal Plans</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">Pricing</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-wider">Company</h4>
            <ul className="text-sm space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">About Us</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">Blog</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">Careers</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">Contact</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-wider">Legal</h4>
            <ul className="text-sm space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">Terms of Service</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">Cookie Policy</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">© 2026 Nutrilicious. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-400 hover:text-white transition duration-300 text-sm">Facebook</a>
            <a href="#" className="text-gray-400 hover:text-white transition duration-300 text-sm">Instagram</a>
            <a href="#" className="text-gray-400 hover:text-white transition duration-300 text-sm">Twitter</a>
          </div>
        </div>
      </footer>
        </>
      )}

      {/* CREATE MEAL PLAN MODAL (Nutritionist) */}
      {showCreateMealPlanModal && selectedPatient && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full p-8 my-8">
            <button
              onClick={() => setShowCreateMealPlanModal(false)}
              className="float-right text-gray-400 hover:text-gray-600 text-2xl"
            >
              ✕
            </button>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Create Meal Plan for {selectedPatient.name}</h2>
            <p className="text-gray-600 mb-6">Design a personalized weekly meal plan</p>
            <form onSubmit={(e) => {
              e.preventDefault()
              const formData = new FormData(e.target)

              const meals = [
                {
                  day: 'Monday',
                  breakfast: {
                    name: formData.get('mon_breakfast_name'),
                    calories: parseInt(formData.get('mon_breakfast_cal')),
                    protein: formData.get('mon_breakfast_protein'),
                    carbs: formData.get('mon_breakfast_carbs') || '0g',
                    calcium: formData.get('mon_breakfast_calcium')
                  },
                  lunch: {
                    name: formData.get('mon_lunch_name'),
                    calories: parseInt(formData.get('mon_lunch_cal')),
                    protein: formData.get('mon_lunch_protein'),
                    carbs: formData.get('mon_lunch_carbs') || '0g',
                    calcium: formData.get('mon_lunch_calcium')
                  },
                  snack: {
                    name: formData.get('mon_snack_name'),
                    calories: parseInt(formData.get('mon_snack_cal')),
                    protein: formData.get('mon_snack_protein'),
                    carbs: formData.get('mon_snack_carbs') || '0g',
                    calcium: formData.get('mon_snack_calcium')
                  },
                  dinner: {
                    name: formData.get('mon_dinner_name'),
                    calories: parseInt(formData.get('mon_dinner_cal')),
                    protein: formData.get('mon_dinner_protein'),
                    carbs: formData.get('mon_dinner_carbs') || '0g',
                    calcium: formData.get('mon_dinner_calcium')
                  }
                },
                {
                  day: 'Tuesday',
                  breakfast: {
                    name: formData.get('tue_breakfast_name'),
                    calories: parseInt(formData.get('tue_breakfast_cal')),
                    protein: formData.get('tue_breakfast_protein'),
                    carbs: formData.get('tue_breakfast_carbs') || '0g',
                    calcium: formData.get('tue_breakfast_calcium')
                  },
                  lunch: {
                    name: formData.get('tue_lunch_name'),
                    calories: parseInt(formData.get('tue_lunch_cal')),
                    protein: formData.get('tue_lunch_protein'),
                    carbs: formData.get('tue_lunch_carbs') || '0g',
                    calcium: formData.get('tue_lunch_calcium')
                  },
                  snack: {
                    name: formData.get('tue_snack_name'),
                    calories: parseInt(formData.get('tue_snack_cal')),
                    protein: formData.get('tue_snack_protein'),
                    carbs: formData.get('tue_snack_carbs') || '0g',
                    calcium: formData.get('tue_snack_calcium')
                  },
                  dinner: {
                    name: formData.get('tue_dinner_name'),
                    calories: parseInt(formData.get('tue_dinner_cal')),
                    protein: formData.get('tue_dinner_protein'),
                    carbs: formData.get('tue_dinner_carbs') || '0g',
                    calcium: formData.get('tue_dinner_calcium')
                  }
                }
              ]

              handleCreateMealPlanForPatient(selectedPatient.id, {
                weekStart: formData.get('weekStart'),
                meals: meals
              })
            }}>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Week Starting</label>
                  <input
                    type="date"
                    name="weekStart"
                    required
                    defaultValue={new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>

                {/* Monday */}
                <div className="border border-green-200 rounded-xl p-6 bg-green-50">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Monday</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {['breakfast', 'lunch', 'snack', 'dinner'].map(meal => (
                      <div key={meal} className="bg-white rounded-lg p-4">
                        <h4 className="font-semibold text-gray-700 capitalize mb-3">{meal}</h4>
                        <input type="text" name={`mon_${meal}_name`} placeholder="Meal name" required className="w-full px-3 py-2 border border-gray-300 rounded-lg mb-2 text-sm" />
                        <div className="grid grid-cols-2 gap-2">
                          <input type="number" name={`mon_${meal}_cal`} placeholder="Calories" required className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
                          <input type="text" name={`mon_${meal}_protein`} placeholder="Protein (g)" required className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
                          <input type="text" name={`mon_${meal}_carbs`} placeholder="Carbs (g)" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
                          <input type="text" name={`mon_${meal}_calcium`} placeholder="Calcium (mg)" required className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tuesday */}
                <div className="border border-green-200 rounded-xl p-6 bg-green-50">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Tuesday</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {['breakfast', 'lunch', 'snack', 'dinner'].map(meal => (
                      <div key={meal} className="bg-white rounded-lg p-4">
                        <h4 className="font-semibold text-gray-700 capitalize mb-3">{meal}</h4>
                        <input type="text" name={`tue_${meal}_name`} placeholder="Meal name" required className="w-full px-3 py-2 border border-gray-300 rounded-lg mb-2 text-sm" />
                        <div className="grid grid-cols-2 gap-2">
                          <input type="number" name={`tue_${meal}_cal`} placeholder="Calories" required className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
                          <input type="text" name={`tue_${meal}_protein`} placeholder="Protein (g)" required className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
                          <input type="text" name={`tue_${meal}_carbs`} placeholder="Carbs (g)" className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
                          <input type="text" name={`tue_${meal}_calcium`} placeholder="Calcium (mg)" required className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3 rounded-lg hover:shadow-lg transition duration-300 font-semibold mt-4"
                >
                  Create Meal Plan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT MEAL PLAN MODAL (Nutritionist) */}
      {showEditMealPlanModal && editingMealDay && selectedPatient && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full p-8 my-8">
            <button
              onClick={() => setShowEditMealPlanModal(false)}
              className="float-right text-gray-400 hover:text-gray-600 text-2xl"
            >
              ✕
            </button>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Edit {editingMealDay.day} Meal Plan</h2>
            <p className="text-gray-600 mb-6">Update meals for {selectedPatient.name}</p>
            <form onSubmit={(e) => {
              e.preventDefault()
              const formData = new FormData(e.target)

              const updatedMeal = {
                day: editingMealDay.day,
                breakfast: {
                  name: formData.get('breakfast_name'),
                  calories: parseInt(formData.get('breakfast_cal')),
                  protein: formData.get('breakfast_protein'),
                  carbs: formData.get('breakfast_carbs'),
                  calcium: formData.get('breakfast_calcium')
                },
                lunch: {
                  name: formData.get('lunch_name'),
                  calories: parseInt(formData.get('lunch_cal')),
                  protein: formData.get('lunch_protein'),
                  carbs: formData.get('lunch_carbs'),
                  calcium: formData.get('lunch_calcium')
                },
                snack: {
                  name: formData.get('snack_name'),
                  calories: parseInt(formData.get('snack_cal')),
                  protein: formData.get('snack_protein'),
                  carbs: formData.get('snack_carbs'),
                  calcium: formData.get('snack_calcium')
                },
                dinner: {
                  name: formData.get('dinner_name'),
                  calories: parseInt(formData.get('dinner_cal')),
                  protein: formData.get('dinner_protein'),
                  carbs: formData.get('dinner_carbs'),
                  calcium: formData.get('dinner_calcium')
                }
              }

              handleEditMealPlan(selectedPatient.id, selectedPatient.mealPlans[0].id, updatedMeal)
            }}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {['breakfast', 'lunch', 'snack', 'dinner'].map(meal => (
                  <div key={meal} className="bg-green-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-700 capitalize mb-3">{meal}</h4>
                    <input
                      type="text"
                      name={`${meal}_name`}
                      defaultValue={editingMealDay[meal].name}
                      placeholder="Meal name"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg mb-2 text-sm"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="number"
                        name={`${meal}_cal`}
                        defaultValue={editingMealDay[meal].calories}
                        placeholder="Calories"
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                      />
                      <input
                        type="text"
                        name={`${meal}_protein`}
                        defaultValue={editingMealDay[meal].protein}
                        placeholder="Protein"
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                      />
                      <input
                        type="text"
                        name={`${meal}_carbs`}
                        defaultValue={editingMealDay[meal].carbs}
                        placeholder="Carbs"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                      />
                      <input
                        type="text"
                        name={`${meal}_calcium`}
                        defaultValue={editingMealDay[meal].calcium}
                        placeholder="Calcium"
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                      />
                    </div>
                  </div>
                ))}
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3 rounded-lg hover:shadow-lg transition duration-300 font-semibold mt-6"
              >
                Update Meal Plan
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ADD CHILD MODAL */}
      {showAddChildModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative">
            <button
              onClick={() => setShowAddChildModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl"
            >
              ✕
            </button>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Add Child Profile</h2>
            <form onSubmit={(e) => {
              e.preventDefault()
              const formData = new FormData(e.target)
              handleAddChild({
                name: formData.get('name'),
                age: parseInt(formData.get('age')),
                gender: formData.get('gender'),
                dob: formData.get('dob')
              })
            }}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Child's Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="Enter child's name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Age</label>
                  <input
                    type="number"
                    name="age"
                    min="1"
                    max="18"
                    required
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="Enter age"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
                  <select
                    name="gender"
                    required
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option value="">Select gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Date of Birth</label>
                  <input
                    type="date"
                    name="dob"
                    required
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3 rounded-lg hover:shadow-lg transition duration-300 font-semibold mt-4"
                >
                  Add Child
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD CHILD DETAILS MODAL */}
      {showAddDetailsModal && selectedChild && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 overflow-y-auto pt-20">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-8 my-8 relative">
            <button
              onClick={() => setShowAddDetailsModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl"
            >
              ✕
            </button>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Add Details for {selectedChild.name}</h2>
            <p className="text-gray-600 mb-6">Help us personalize the nutrition plan</p>
            <form onSubmit={(e) => {
              e.preventDefault()
              const formData = new FormData(e.target)
              const allergies = []
              if (formData.get('dairy')) allergies.push('Dairy')
              if (formData.get('nuts')) allergies.push('Nuts')
              if (formData.get('gluten')) allergies.push('Gluten')
              if (formData.get('eggs')) allergies.push('Eggs')

              handleAddChildDetails({
                height: formData.get('height'),
                weight: formData.get('weight'),
                allergies: allergies,
                dietaryPreference: formData.get('dietaryPreference'),
                medicalConditions: formData.get('medicalConditions') || 'None'
              })
            }}>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Height (cm)</label>
                    <input
                      type="number"
                      name="height"
                      required
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      placeholder="120"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Weight (kg)</label>
                    <input
                      type="number"
                      name="weight"
                      step="0.1"
                      required
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      placeholder="25"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Allergies (Select all that apply)</label>
                  <div className="grid grid-cols-2 gap-3">
                    <label className="flex items-center gap-2 p-3 border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer">
                      <input type="checkbox" name="dairy" className="w-4 h-4 text-green-600" />
                      <span className="text-gray-700">Dairy</span>
                    </label>
                    <label className="flex items-center gap-2 p-3 border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer">
                      <input type="checkbox" name="nuts" className="w-4 h-4 text-green-600" />
                      <span className="text-gray-700">Nuts</span>
                    </label>
                    <label className="flex items-center gap-2 p-3 border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer">
                      <input type="checkbox" name="gluten" className="w-4 h-4 text-green-600" />
                      <span className="text-gray-700">Gluten</span>
                    </label>
                    <label className="flex items-center gap-2 p-3 border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer">
                      <input type="checkbox" name="eggs" className="w-4 h-4 text-green-600" />
                      <span className="text-gray-700">Eggs</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Dietary Preference</label>
                  <select
                    name="dietaryPreference"
                    required
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option value="">Select preference</option>
                    <option value="vegetarian">Vegetarian</option>
                    <option value="vegan">Vegan</option>
                    <option value="eggetarian">Eggetarian</option>
                    <option value="non-vegetarian">Non-Vegetarian</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Medical Conditions (Optional)</label>
                  <textarea
                    name="medicalConditions"
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="Any medical conditions we should know about?"
                    rows="3"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3 rounded-lg hover:shadow-lg transition duration-300 font-semibold mt-4"
                >
                  Save Details & Generate Meal Plan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD MEAL MODAL */}
      {showAddMealModal && selectedChild && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 overflow-y-auto pt-20">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-8 my-8 relative">
            <button
              onClick={() => setShowAddMealModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl"
            >
              ✕
            </button>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Log Meal for {selectedChild.name}</h2>
            <p className="text-gray-600 mb-6">Track what your child ate today</p>
            <form onSubmit={(e) => {
              e.preventDefault()
              const formData = new FormData(e.target)

              const foodItemsText = formData.get('foodItems')
              const items = foodItemsText.split(',').map(item => ({
                name: item.trim(),
                category: 'other'
              }))

              handleAddMeal({
                date: formData.get('date'),
                mealType: formData.get('mealType'),
                items: items,
                nutrition: {
                  calories: parseInt(formData.get('calories')) || 0,
                  protein: formData.get('protein') || '0g',
                  calcium: formData.get('calcium') || '0mg'
                }
              })
            }}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                  <input
                    type="date"
                    name="date"
                    required
                    defaultValue={new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Meal Type</label>
                  <select
                    name="mealType"
                    required
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option value="">Select meal type</option>
                    <option value="breakfast">Breakfast</option>
                    <option value="lunch">Lunch</option>
                    <option value="snack">Snack</option>
                    <option value="dinner">Dinner</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Food Items (comma-separated)</label>
                  <textarea
                    name="foodItems"
                    required
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="e.g., Banana, Oatmeal, Milk"
                    rows="2"
                  ></textarea>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Calories</label>
                    <input
                      type="number"
                      name="calories"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      placeholder="250"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Protein</label>
                    <input
                      type="text"
                      name="protein"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      placeholder="10g"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Calcium</label>
                    <input
                      type="text"
                      name="calcium"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      placeholder="200mg"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3 rounded-lg hover:shadow-lg transition duration-300 font-semibold mt-4"
                >
                  Log Meal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* FLOATING CHATBOT */}
      <div className="fixed bottom-8 right-8 z-30">
        {/* Chat Window */}
        {showChatBot && (
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md h-[600px] mb-4 flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-300 border border-green-100">
            {/* Chat Header */}
            <div className="bg-gradient-to-r from-green-600 via-green-500 to-emerald-600 text-white p-5 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="text-2xl">🥗</span>
                <div>
                  <h3 className="font-bold text-lg">Nutrilicious Bot</h3>
                  <p className="text-xs text-green-100">Always here to help</p>
                </div>
              </div>
              <button
                onClick={() => setShowChatBot(false)}
                className="text-white hover:bg-green-700 rounded-full w-8 h-8 flex items-center justify-center transition hover:scale-110 transform"
              >
                ✕
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-gradient-to-b from-gray-50 to-white scrollbar-thin scrollbar-thumb-green-300 scrollbar-track-gray-100">
              {chatMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-300`}
                >
                  <div
                    className={`px-5 py-3 rounded-2xl text-sm leading-relaxed max-w-xs ${
                      msg.type === 'user'
                        ? 'bg-green-600 text-white rounded-br-none shadow-md'
                        : 'bg-gray-100 text-gray-800 rounded-bl-none shadow-sm border border-gray-200'
                    }`}
                  >
                    {msg.type === 'bot' ? formatAnswer(msg.text) : msg.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <div className="px-5 py-3 rounded-2xl bg-gray-100 text-gray-800 rounded-bl-none shadow-sm border border-gray-200">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-green-600 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-green-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      <div className="w-2 h-2 bg-green-600 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Chat Input */}
            <form
              onSubmit={handleChatSubmit}
              className="border-t border-gray-200 p-4 bg-white flex gap-2"
            >
              <input
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                placeholder="Ask about recipes, nutrition..."
                disabled={isLoading}
                className="flex-1 px-4 py-2.5 border-2 border-gray-300 rounded-full focus:outline-none focus:border-green-600 focus:ring-0 text-sm placeholder-gray-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
              />
              <button
                type="submit"
                disabled={isLoading}
                className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-4 py-2.5 rounded-full hover:shadow-lg hover:from-green-700 hover:to-emerald-700 transition font-semibold text-sm active:scale-95 transform disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? '...' : 'Send'}
              </button>
            </form>
          </div>
        )}

        {/* Chat Toggle Button */}
        <button
          onClick={() => setShowChatBot(!showChatBot)}
          className={`bg-gradient-to-br from-green-600 to-emerald-700 text-white rounded-full w-16 h-16 flex items-center justify-center shadow-2xl transition duration-300 text-3xl hover:scale-110 transform hover:shadow-green-500/50 active:scale-95 ${
            showChatBot ? 'ring-4 ring-green-300' : ''
          }`}
        >
          {showChatBot ? '✕' : '💬'}
        </button>
      </div>
    </div>
  )
}

export default App