import { notFound } from 'next/navigation'
import { client } from '@/sanity/lib/client'
import { defineQuery } from 'next-sanity'
import SchoolClientView from './SchoolClientView'

export const dynamic = "force-dynamic"
export const revalidate = 0

const SCHOOL_QUERY = defineQuery(`*[
  _type == "school" &&
  slug.current == $schoolSlug
][0]{
  _id,
  name,
  logo {
    asset->{
      url
    }
  },
  offlinePaymentLink,
  onlinePaymentLink,
  description
}`)

export default async function SchoolPage({
  params,
}: {
  params: Promise<{ schoolSlug: string }>
}) {
  const { schoolSlug } = await params
  
  const school = await client.fetch(SCHOOL_QUERY, { schoolSlug })

  if (!school) {
    notFound()
  }

  const schoolData = {
    name: school.name,
    description: school.description,
    logoUrl: school.logo?.asset?.url,
    offlinePaymentLink: school.offlinePaymentLink,
    onlinePaymentLink: school.onlinePaymentLink,
  }

  return <SchoolClientView school={schoolData} />
}
