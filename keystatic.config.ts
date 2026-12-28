import { config, fields, singleton, collection } from '@keystatic/core';
import { helpCategories } from './src/lib/help-categories';

const image = (label: string, dir: string) =>
  fields.image({
    label,
    directory: `public/images/${dir}`,
    publicPath: `/images/${dir}/`,
  });

const titledItems = (label: string) =>
  fields.array(
    fields.object({
      title: fields.text({ label: 'Title' }),
      body: fields.text({ label: 'Body', multiline: true }),
    }),
    { label, itemLabel: (p) => p.fields.title.value || 'Item' }
  );

export default config({
  storage: import.meta.env.PROD
    ? { kind: 'github', repo: 'EQUILUX-AI/eq-site' }
    : { kind: 'local' },
  ui: {
    brand: { name: 'Equilux AI' },
    navigation: {
      Pages: ['home', 'getStarted', 'support', 'help', 'tips', 'legal'],
      Site: ['settings'],
    },
  },
  singletons: {
    settings: singleton({
      label: 'Site settings',
      path: 'src/content/settings',
      format: { data: 'yaml' },
      schema: {
        siteName: fields.text({ label: 'Site name' }),
        description: fields.text({
          label: 'Site description',
          description: 'Shown in search results and link previews.',
          multiline: true,
        }),
        logo: image('Logo', 'site'),
        nav: fields.array(
          fields.object({
            label: fields.text({ label: 'Label' }),
            href: fields.text({ label: 'Link' }),
            button: fields.checkbox({ label: 'Show as button' }),
          }),
          { label: 'Navigation', itemLabel: (p) => p.fields.label.value }
        ),
        crispWebsiteId: fields.text({
          label: 'Crisp Website ID',
          description: 'Shows the Crisp chat button on the site. Leave empty to turn chat off.',
          validation: { pattern: { regex: /^([0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12})?$/, message: 'Must be a Crisp Website ID, or empty.' } },
        }),
        footer: fields.text({ label: 'Footer text' }),
      },
    }),
    home: singleton({
      label: 'Home',
      path: 'src/content/home',
      format: { data: 'yaml' },
      schema: {
        hero: fields.object(
          {
            heading: fields.text({ label: 'Heading' }),
            subheading: fields.text({ label: 'Subheading', multiline: true }),
            image: image('Background image', 'home'),
          },
          { label: 'Hero' }
        ),
        features: fields.array(
          fields.object({
            heading: fields.text({ label: 'Heading' }),
            body: fields.text({ label: 'Body', multiline: true }),
            image: image('Image', 'home'),
          }),
          { label: 'Feature rows', itemLabel: (p) => p.fields.heading.value }
        ),
        ctas: fields.array(
          fields.object({
            label: fields.text({ label: 'Label' }),
            href: fields.text({ label: 'Link' }),
            image: image('Badge image (optional, replaces the button)', 'site'),
          }),
          { label: 'Call-to-action buttons', itemLabel: (p) => p.fields.label.value }
        ),
        savings: fields.object(
          {
            heading: fields.text({ label: 'Heading' }),
            image: image('Image', 'home'),
            items: titledItems('Points'),
          },
          { label: 'Savings section' }
        ),
        about: fields.object(
          {
            heading: fields.text({ label: 'Heading' }),
            lead: fields.text({ label: 'Lead' }),
            body: fields.text({ label: 'Body', multiline: true }),
            items: titledItems('Points'),
            image: image('Image', 'home'),
          },
          { label: 'About' }
        ),
        faq: fields.object(
          {
            heading: fields.text({ label: 'Heading' }),
            items: fields.array(
              fields.object({
                question: fields.text({ label: 'Question' }),
                answer: fields.text({ label: 'Answer', multiline: true }),
              }),
              { label: 'Questions', itemLabel: (p) => p.fields.question.value }
            ),
          },
          { label: 'FAQ' }
        ),
        contact: fields.object(
          {
            heading: fields.text({ label: 'Heading' }),
            phone: fields.text({ label: 'Phone' }),
            email: fields.text({ label: 'Email' }),
            address: fields.text({ label: 'Address' }),
          },
          { label: 'Contact' }
        ),
      },
    }),
    getStarted: singleton({
      label: 'Get Started',
      path: 'src/content/get-started',
      format: { data: 'yaml' },
      schema: {
        heading: fields.text({ label: 'Heading' }),
        intro: fields.text({ label: 'Intro', multiline: true }),
      },
    }),
    support: singleton({
      label: 'Support',
      path: 'src/content/support',
      format: { data: 'yaml' },
      schema: {
        heading: fields.text({ label: 'Heading' }),
        intro: fields.text({ label: 'Intro', multiline: true }),
        faq: fields.array(
          fields.object({
            question: fields.text({ label: 'Question' }),
            answer: fields.text({ label: 'Answer', multiline: true }),
          }),
          { label: 'Questions', itemLabel: (p) => p.fields.question.value }
        ),
      },
    }),
  },
  collections: {
    tips: collection({
      label: 'Energy Tips',
      slugField: 'title',
      path: 'src/content/tips/*',
      format: { contentField: 'content' },
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        subtitle: fields.text({ label: 'Subtitle' }),
        date: fields.date({ label: 'Published date', validation: { isRequired: true } }),
        content: fields.markdoc({
          label: 'Content',
          options: { image: { directory: 'public/images/tips', publicPath: '/images/tips/' } },
        }),
      },
    }),
    help: collection({
      label: 'Help articles',
      slugField: 'title',
      path: 'src/content/help/*',
      format: { contentField: 'content' },
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        summary: fields.text({
          label: 'Summary',
          description: 'Shown on the Help page and in search results.',
          validation: { isRequired: true },
        }),
        category: fields.select({
          label: 'Section',
          options: helpCategories,
          defaultValue: 'getting-started',
        }),
        order: fields.integer({
          label: 'Order in section',
          description: 'Lower numbers come first.',
          defaultValue: 1,
          validation: { isRequired: true },
        }),
        content: fields.markdoc({
          label: 'Content',
          options: { image: { directory: 'public/images/help', publicPath: '/images/help/' } },
        }),
      },
    }),
    legal: collection({
      label: 'Legal',
      slugField: 'title',
      path: 'src/content/legal/*',
      format: { contentField: 'content' },
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        lastUpdated: fields.date({ label: 'Last updated', validation: { isRequired: true } }),
        content: fields.markdoc({ label: 'Content' }),
      },
    }),
  },
});
