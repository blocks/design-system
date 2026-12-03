import { Badge, Body, BodySmall, Heading, Stack, Text } from '@blocks/design-system'
import styles from './nutrition-label.module.css'

interface Nutrient {
  name: string
  amount: string
  dailyValue?: string
  /** Sub-nutrients sit indented under their parent, in regular weight. */
  indent?: 1 | 2
}

const macronutrients: Nutrient[] = [
  { name: 'Total Fat', amount: '9g', dailyValue: '12%' },
  { name: 'Saturated Fat', amount: '1.5g', dailyValue: '8%', indent: 1 },
  { name: 'Trans Fat', amount: '0g', indent: 1 },
  { name: 'Cholesterol', amount: '0mg', dailyValue: '0%' },
  { name: 'Sodium', amount: '140mg', dailyValue: '6%' },
  { name: 'Total Carbohydrate', amount: '36g', dailyValue: '13%' },
  { name: 'Dietary Fiber', amount: '4g', dailyValue: '14%', indent: 1 },
  { name: 'Total Sugars', amount: '11g', indent: 1 },
  { name: 'Includes 9g Added Sugars', amount: '', dailyValue: '18%', indent: 2 },
  { name: 'Protein', amount: '6g' },
]

const micronutrients: Nutrient[] = [
  { name: 'Vitamin D', amount: '0mcg', dailyValue: '0%' },
  { name: 'Calcium', amount: '30mg', dailyValue: '2%' },
  { name: 'Iron', amount: '1.8mg', dailyValue: '10%' },
  { name: 'Potassium', amount: '210mg', dailyValue: '4%' },
]

function NutrientRows({ nutrients }: { nutrients: Nutrient[] }) {
  return nutrients.map((nutrient) => (
    <tr key={nutrient.name} data-indent={nutrient.indent}>
      <th scope="row">
        <span className={styles.nutrient}>{nutrient.name}</span> {nutrient.amount}
      </th>
      <td>{nutrient.dailyValue}</td>
    </tr>
  ))
}

// A Server Component: a product blurb beside a nutrition facts panel. The
// panel is semantic markup (a heading, a serving summary and a table) drawn in
// one ink, the text token.
export default function NutritionLabel() {
  return (
    <article aria-labelledby="nutrition-label-product" className={styles.product}>
      <div className={styles.layout}>
        <Stack gap="md" dangerouslySetClassName={styles.blurb}>
          <Text fontSize="xs" fontWeight="semibold" color="text-muted">
            Tidewater Pantry · Granola
          </Text>
          <Heading as="h3" id="nutrition-label-product" fontSize="xl" dangerouslySetClassName={styles.balance}>
            Oat clusters, maple & sea salt
          </Heading>
          <Stack direction="row" gap="xs" wrap="wrap">
            <Badge>Whole grain</Badge>
            <Badge>Vegan</Badge>
            <Badge>6g protein</Badge>
          </Stack>
          <Body margin="none">
            Slow-baked rolled oats and almonds, glazed with dark maple syrup and finished with flaky sea salt. Big,
            crunchy clusters that hold up in cold milk.
          </Body>
          <Text fontSize="lg" fontWeight="semibold">
            $6.49 <Text fontSize="sm" color="text-muted">· 15.5 oz (440g)</Text>
          </Text>
          <BodySmall margin="none" color="text-muted">
            <strong>Ingredients:</strong> whole grain rolled oats, almonds, maple syrup, cane sugar, sunflower oil, brown
            rice flour, sea salt, cinnamon. <strong>Contains:</strong> almonds.
          </BodySmall>
        </Stack>

        {/* Printed labels are black on white, so this one keeps the light theme in dark mode. */}
        <section aria-labelledby="nutrition-label-title" data-ds-theme="light" className={styles.label}>
          <h4 id="nutrition-label-title" className={styles.title}>
            Nutrition Facts
          </h4>
          <p className={styles.servings}>8 servings per container</p>
          <p className={styles.servingSize}>
            <span>Serving size</span>
            <span>⅔ cup (55g)</span>
          </p>
          <p className={styles.calories}>
            <span className={styles.perServing}>Amount per serving</span>
            <span>Calories</span>
            <span className={styles.calorieCount}>240</span>
          </p>
          <table className={styles.table}>
            <caption className={styles.visuallyHidden}>Nutrients per serving</caption>
            <thead>
              <tr>
                <th scope="col">
                  <span className={styles.visuallyHidden}>Nutrient and amount</span>
                </th>
                <th scope="col">% Daily Value*</th>
              </tr>
            </thead>
            <tbody>
              <NutrientRows nutrients={macronutrients} />
            </tbody>
            <tbody className={styles.micros}>
              <NutrientRows nutrients={micronutrients} />
            </tbody>
          </table>
          <p className={styles.footnote}>
            * The % Daily Value (DV) tells you how much a nutrient in a serving of food contributes to a daily diet. 2,000
            calories a day is used for general nutrition advice.
          </p>
        </section>
      </div>
    </article>
  )
}
