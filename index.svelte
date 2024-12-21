<script lang="ts">
	import { CalendarDate, getLocalTimeZone, today } from '@internationalized/date';
	import { Camera, Check, ChevronsUpDown, Plus, Trash } from 'lucide-svelte';
	import { createEventDispatcher, tick } from 'svelte';
	import { toast } from 'svelte-sonner';
	import { superForm } from 'sveltekit-superforms';
	import { zodClient } from 'sveltekit-superforms/adapters';

	import { memberFormSchema } from '$lib/schemas/member';

	import { goto } from '$app/navigation';
	import Loader from '$lib/components/reusable/Loader.svelte';
	import { buttonVariants } from '$lib/components/ui/button';
	import Button from '$lib/components/ui/button/button.svelte';
	import * as Avatar from '$lib/components/ui/avatar';
	import * as Command from '$lib/components/ui/command';
	import * as Form from '$lib/components/ui/form';
	import { Input } from '$lib/components/ui/input';
	import Label from '$lib/components/ui/label/label.svelte';
	import * as Popover from '$lib/components/ui/popover';
	import { RadioGroup, RadioGroupItem } from '$lib/components/ui/radio-group';
	import { ScrollArea } from '$lib/components/ui/scroll-area';
	import * as Select from '$lib/components/ui/select';
	import { countries, usStates, sourceOptions } from '$lib/stores/constants';
	import { user } from '$lib/stores/user';
	import { cn } from '$lib/utils.js';
	import type { IMemberContact } from '$lib/types/member-contact';
	import type { IMemberPost } from '$lib/types/member-post';
	import type { IAddress } from '$lib/types/address';
	import { Textarea } from '$lib/components/ui/textarea';
	import Section from '$lib/components/reusable/Section.svelte';

	export let data;
	export let canGoBack: boolean = true;
	export let action: 'create' | 'update' = 'create';

	const { superValidated, membershipPlans } = data;

	const dispatch = createEventDispatcher();

	let isBusy = false;
	let stateSelector = false;
	let imgInput: HTMLInputElement | null = null;
	let photoUrl: string | null = null;

	const relations = [
		'',
		'Parent',
		'Spouse',
		'Sibling',
		'Family Member',
		'Friend',
		'Legal Guardian',
		'Caretaker',
		'Other'
	];

	const form = superForm(superValidated, {
		validators: zodClient(memberFormSchema),
		SPA: true,
		dataType: 'json',
        onUpdated: ({ form }) => {
            $formData = form;
        },
	});

	const { form: formData, enhance, errors, validateForm } = form;

	if (action === 'update') {
		photoUrl = $formData.photoUrl;
	}
	const onSignUp = async () => {
		let phoneCode = countries.find((f) => f.iso === $formData.country)?.code ?? '1';
		if ($formData.phone.startsWith('+')) {
			if (!$formData.phone.startsWith(+${phoneCode})) {
				toast.error('Phone number is invalid');
				return;
			}
		} else if ($formData.phone.startsWith('0')) {
			$formData.phone = +${phoneCode}${$formData.phone.slice(1)};
		} else if ($formData.phone.startsWith(phoneCode)) {
			$formData.phone = +${phoneCode}${$formData.phone};
		} else {
			toast.error('Phone number is invalid');
			return;
		}

		const result = await validateForm();

		if (result.valid) {
			isBusy = true;

			try {
				const formData = new FormData();
				if (photoUrl) {
					const response = await fetch(photoUrl);
					const blob = await response.blob();
					formData.append(
						'avatar',
						blob,
						${$user.selectedGymId}_${$formData.firstName}_${$formData.lastName}_avatar.png
					);
				} else {
					formData.append('avatar', '');
				}

				const address: IAddress = {
					street1: $formData.street1,
					street2: $formData.street2,
					city: $formData.city,
					state: $formData.state,
					zip: $formData.zipCode,
					country: $formData.country
				};

				const contacts: IMemberContact[] = $formData.contacts.map((c: IMemberContact) => ({
					...c,
					name: c.name,
					phone: c.phone,
					relation: c.relation
				}));

				const body: Partial<IMemberPost> = {
					...address,
					contacts,
					birthDate: new Date($formData.birthDate),
					email: $formData.email,
					firstName: $formData.firstName,
					lastName: $formData.lastName,
					gender: $formData.gender,
					memberships: $formData.memberships,
					password: $formData.password,
					phone: $formData.phone,
					source: $formData.source,
					gymId: $user.selectedGymId!,
					joinDate: new Date($formData.joinDate),
					isVisitor: $formData.memberType === 'Visitor',
					waiverUrl: $formData.waiverUrl
				};

				formData.append('data', JSON.stringify(body));

				const res = await user.gymAction.createMember(formData);

				if (res instanceof Error) {
					toast.error('Unable to create member');
				} else {
					toast.success('Member has been created');
					if (canGoBack) goto(/manager/members/profile/${res.id}/add-membership);
					else {
						await resetForm();
						await dispatch('memberAdded', res);
					}
				}
				// eslint-disable-next-line @typescript-eslint/no-explicit-any
			} catch (error: any) {
				if (error.response) {
					toast.error(error.response.data);
				} else {
					toast.error(error.message);
				}
			}

			isBusy = false;
		} else {
			errors.set(result.errors);
		}
	};

	const onUpdate = async () => {
		const result = await validateForm();
		if (result.valid) {
			isBusy = true;
			try {
				const formData = new FormData();
				if (photoUrl && photoUrl.startsWith('data:image')) {
					const response = await fetch(photoUrl);
					const blob = await response.blob();
					formData.append(
						'avatar',
						blob,
						${$user.selectedGymId}_${$formData.firstName}_${$formData.lastName}_avatar.png
					);
				} else {
					formData.append('avatar', '');
				}

				const address: IAddress = {
					addressId: $formData.addressId,
					street1: $formData.street1,
					street2: $formData.street2,
					city: $formData.city,
					state: $formData.state,
					zip: $formData.zipCode,
					country: $formData.country
				};
				const contacts: IMemberContact[] = $formData.contacts.map((c: IMemberContact) => ({
					...c,
					name: c.name,
					phone: c.phone,
					relation: c.relation
				}));

				const body: Partial<IMemberPost> = {
					...address,
					contacts,
					birthDate: new Date($formData.birthDate),
					email: $formData.email,
					firstName: $formData.firstName,
					lastName: $formData.lastName,
					gender: $formData.gender,
					memberships: $formData.memberships,
					password: $formData.password,
					phone: $formData.phone,
					source: $formData.source,
					gymId: $user.selectedGymId!,
					joinDate: new Date($formData.joinDate),
					isVisitor: $formData.memberType === 'Visitor',
					waiverUrl: $formData.waiverUrl
				};
				const res = await user.gymAction.updateMember(formData, $formData.id);
				if (res instanceof Error) {
					return toast.error(res.message);
				}

				toast.success('Member has been updated');

				goto('/manager/members/list', { invalidateAll: true });
			} catch (error) {
				toast.error('Unable to update member');
			}
		} else {
			errors.set(result.errors);
		}
	};

	$: selectedState = usStates.find((f) => f.code === $formData.state)?.state ?? 'Select a state...';
	$: countryCode = countries.find((f) => f.iso === $formData.country)?.code ?? '1';

	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	const handleSelectGender = (v: any) => {
		v && ($formData.gender = v.value);
	};

	const handleSelectCountry = (country: any) => {
		if (country.value === 'US') {
			$formData.state = '';
		}
		country && ($formData.country = country.value);
	};

	const closeAndFocusStateTrigger = (triggerId: string) => {
		stateSelector = false;
		tick().then(() => {
			document.getElementById(triggerId)?.focus();
		});
	};

	const addContact = () => {
		$formData.contacts = [
			...$formData.contacts,
			{
				name: '',
				phone: '',
				relation: ''
			}
		];
	};

	const handleMembershipPlans = (planId: number) => {
		if (!$formData.memberships.includes(planId)) {
			$formData.memberships = [...$formData.memberships, planId];
		} else {
			$formData.memberships = $formData.memberships.filter((id: number) => id !== planId);
		}
	};

	async function captureFromCamera() {
		try {
			// Access camera
			const videoStream = await navigator.mediaDevices.getUserMedia({ video: true });
			const video = document.createElement('video');
			video.srcObject = videoStream;

			// Wait for the video to load and start playing
			await new Promise<void>((resolve) => {
				video.onloadedmetadata = () => {
					video.play();
					resolve();
				};
			});

			// Create canvas and set dimensions to match the video
			const canvas = document.createElement('canvas');
			canvas.width = video.videoWidth;
			canvas.height = video.videoHeight;

			// Wait briefly to ensure the video is rendering properly
			await new Promise((resolve) => setTimeout(resolve, 100));

			// Draw video frame on canvas
			const context = canvas.getContext('2d');
			if (context) {
				context.drawImage(video, 0, 0, canvas.width, canvas.height);
			}

			// Get image data URL
			photoUrl = canvas.toDataURL('image/png');
			// Stop the video stream
			videoStream.getTracks().forEach((track) => track.stop());
		} catch (err) {
			console.error('Error capturing from camera:', err);
		}
	}

	function uploadPhoto(event: Event) {
		const target = event.target as HTMLInputElement;
		if (target && target.files) {
			const file = target.files[0];
			if (file) {
				const reader = new FileReader();
				reader.onload = () => {
					photoUrl = reader.result as string;
				};
				reader.readAsDataURL(file);
			}
		}
	}

	function resetForm() {
		$formData.memberType = 'Member';
		$formData.firstName = '';
		$formData.lastName = '';
		$formData.gender = '';
		$formData.phone = '';
		$formData.email = '';
		$formData.birthDate = '';
		$formData.joinDate = '';
		$formData.street1 = '';
		$formData.city = '';
		$formData.zipCode = '';
		$formData.state = '';
		$formData.contacts = [];
		$formData.country = 'US';
		$formData.source = '';
		$formData.memberships = [];
		$formData.waiverUrl = '';
		$formData.password = '';
		$formData.confirmPassword = '';
		photoUrl = null;
	}
</script>

<Section class="">
	<form method="POST" use:enhance class="pb-20">
		<div class="card mt-4 rounded-lg bg-white px-6 py-5">
			<h2 class="text-lg font-medium">Member Details</h2>

			<div class="mt-7">
				<Form.Field {form} name="memberType">
					<Form.Control>
						<RadioGroup class="flex gap-4" bind:value={$formData.memberType}>
							<div class="group flex select-none items-center transition-all">
								<RadioGroupItem id="membersCheck" value={'Member'} name="membersCheck" />
								<Label for="membersCheck" class="mb-0 pl-3">Member</Label>
							</div>
							<div class="group flex select-none items-center transition-all">
								<RadioGroupItem value={'Visitor'} id="visitorsCheck" />
								<Label for="visitorsCheck" class="mb-0 pl-3">Visitor</Label>
							</div>
						</RadioGroup>
					</Form.Control>
				</Form.Field>
			</div>
			<div class="mt-7 grid grid-cols-3 gap-x-8 gap-y-5">
				<Form.Field {form} name="firstName">
					<Form.Control let:attrs>
						<Form.Label>First Name</Form.Label>
						<Input
							autocomplete="given-name"
							placeholder="Alex"
							required
							{...attrs}
							bind:value={$formData.firstName}
						/>
					</Form.Control>
					<Form.FieldErrors />
				</Form.Field>

				<Form.Field {form} name="lastName">
					<Form.Control let:attrs>
						<Form.Label>Last Name</Form.Label>
						<Input
							autocomplete="family-name"
							placeholder="Matheus"
							required
							{...attrs}
							bind:value={$formData.lastName}
						/>
					</Form.Control>
					<Form.FieldErrors />
				</Form.Field>

				<Form.Field {form} name="gender">
					<Form.Control let:attrs>
						<Form.Label>Gender</Form.Label>
						<Select.Root
							selected={{ value: 'Male', label: 'Male' }}
							required
							onSelectedChange={handleSelectGender}
						>
							<Select.Trigger {...attrs}>
								<Select.Value />
							</Select.Trigger>
							<Select.Content>
								<Select.Item value="Male" label="Male" />
								<Select.Item value="Female" label="Female" />
							</Select.Content>
						</Select.Root>
						<input hidden bind:value={$formData.gender} name={attrs.name} />
					</Form.Control>

					<Form.FieldErrors />
				</Form.Field>

				<Form.Field {form} name="phone">
					<Form.Control let:attrs>
						<Form.Label>Phone number</Form.Label>
						<Input
							autocomplete="phone"
							type="tel"
							placeholder="+11234567891"
							required
							{...attrs}
							bind:value={$formData.phone}
						/>
					</Form.Control>
					<Form.FieldErrors />
				</Form.Field>

				<Form.Field {form} name="email">
					<Form.Control let:attrs>
						<Form.Label>Email address</Form.Label>
						<Input
							autocomplete="email"
							required
							type="email"
							placeholder="my@email.com"
							{...attrs}
							bind:value={$formData.email}
						/>
					</Form.Control>
					<Form.FieldErrors />
				</Form.Field>

				<Form.Field {form} name="birthDate">
					<Form.Control let:attrs>
						<Form.Label>Date of birth</Form.Label>
						<br />
						<input
							required
							type="date"
							name={attrs.name}
							min={new CalendarDate(1900, 1, 1).toString()}
							max={today(getLocalTimeZone()).toString()}
							bind:value={$formData.birthDate}
							class={cn(
								buttonVariants({ variant: 'outline' }),
								'w-full max-w-[100%] justify-start pl-4 text-left font-normal',
								!$formData.birthDate && 'text-muted-foreground'
							)}
						/>
						<Form.FieldErrors />
					</Form.Control>
					<Form.FieldErrors />
				</Form.Field>

				<Form.Field {form} name="joinDate">
					<Form.Control let:attrs>
						<Form.Label>Join date</Form.Label>
						<br />
						<input
							required
							type="date"
							name={attrs.name}
							min={new CalendarDate(2020, 1, 1).toString()}
							bind:value={$formData.joinDate}
							class={cn(
								buttonVariants({ variant: 'outline' }),
								'w-full max-w-[100%] justify-start pl-4 text-left font-normal',
								!$formData.birthDate && 'text-muted-foreground'
							)}
						/>
						<Form.FieldErrors />
					</Form.Control>
					<Form.FieldErrors />
				</Form.Field>
			</div>
		</div>
		<div class="card mt-8 rounded-lg px-6 py-4 pb-8">
			<h2 class="text-lg font-medium">Address</h2>

			<div class="mt-7 grid grid-cols-3 gap-x-8 gap-y-5">
				<Form.Field {form} name="street1">
					<Form.Control let:attrs>
						<Form.Label>Street address</Form.Label>
						<Input
							autocomplete="address"
							placeholder="123 Street"
							required
							{...attrs}
							bind:value={$formData.street1}
						/>
					</Form.Control>
					<Form.FieldErrors />
				</Form.Field>

				<Form.Field {form} name="street2" class="flex-1">
					<Form.Control let:attrs>
						<Label for="street2" class="font-normal">Street Address 2</Label>
						<Input type="text" bind:value={$formData.street2} {...attrs} />
					</Form.Control>
					<Form.FieldErrors />
				</Form.Field>

				<Form.Field {form} name="city">
					<Form.Control let:attrs>
						<Form.Label>City</Form.Label>
						<Input
							autocomplete="locality"
							placeholder="Athena"
							required
							{...attrs}
							bind:value={$formData.city}
						/>
					</Form.Control>
					<Form.FieldErrors />
				</Form.Field>

				<Form.Field {form} name="zipCode">
					<Form.Control let:attrs>
						<Form.Label>Zip / Postal code</Form.Label>
						<Input
							autocomplete="postal-code"
							placeholder="-*"
							required
							{...attrs}
							bind:value={$formData.zipCode}
						/>
					</Form.Control>
					<Form.FieldErrors />
				</Form.Field>

				<Form.Field {form} name="state" class="flex-1">
					<Form.Control let:attrs>
						<Label for="state" class="font-normal">State</Label>
						{#if $formData.country == 'US'}
							<br />
							<Popover.Root bind:open={stateSelector} let:ids>
								<Popover.Trigger asChild let:builder>
									<Button
										builders={[builder]}
										variant="outline"
										role="combobox"
										aria-expanded={stateSelector}
										class="w-[100%] justify-between"
									>
										{selectedState}
										<ChevronsUpDown class="ml-2 h-4 w-4 shrink-0 opacity-50" />
									</Button>
								</Popover.Trigger>
								<Popover.Content>
									<Command.Root>
										<Command.Input placeholder="Search state..." />
										<Command.Empty>No state found.</Command.Empty>
										<Command.Group>
											<ScrollArea class="h-72 w-[100%]">
												{#each usStates as state}
													<Command.Item
														value={state.code}
														onSelect={(currentValue) => {
															$formData.state = currentValue;
															closeAndFocusStateTrigger(ids.trigger);
														}}
													>
														<Check
															class={cn(
																'mr-2 h-4 w-4',
																$formData.state !== state.code && 'text-transparent'
															)}
														/>
														{state.state}
													</Command.Item>
												{/each}
											</ScrollArea>
										</Command.Group>
									</Command.Root>
								</Popover.Content>
							</Popover.Root>
						{:else}
							<Input placeholder="Enter state or region" {...attrs} bind:value={$formData.state} />
						{/if}
					</Form.Control>
					<Form.FieldErrors />
				</Form.Field>

				<Form.Field {form} name="country" class="flex-1">
					<Form.Control let:attrs>
						<Form.Label>Country</Form.Label>
						<Select.Root
							selected={{
								value: $formData.country,
								label: countries.find((c) => c.iso === $formData.country)?.country
							}}
							onSelectedChange={handleSelectCountry}
						>
							<Select.Trigger {...attrs}>
								<Select.Value />
							</Select.Trigger>
							<Select.Content class="max-h-[min(50vh,_500px)] overflow-y-scroll">
								{#each countries as country}
									<Select.Item value={country.iso} label={country.country} />
								{/each}
							</Select.Content>
						</Select.Root>

						<input type="hidden" bind:value={$formData.country} name="country" />
					</Form.Control>
					<Form.FieldErrors />
				</Form.Field>
			</div>
		</div>

		<div class="card mt-8 rounded-lg px-6 py-4 pb-8">
			<h2 class="text-lg font-medium">Contacts</h2>
			{#each $formData.contacts as contact, i}
				<div
					class="mt-4 grid gap-x-4 gap-y-4 sm:grid-cols-[repeat(4,_minmax(0,_1fr))] md:grid-cols-[30%_30%30%_5%]"
				>
					<Form.Field {form} name="contact.name">
						<Form.Control let:attrs>
							<Form.Label>Contact Name</Form.Label>
							<Input placeholder="James Smith" required {...attrs} bind:value={contact.name} />
						</Form.Control>
						<Form.FieldErrors />
					</Form.Field>

					<Form.Field {form} name="contact.phone">
						<Form.Control let:attrs>
							<Form.Label>Phone Number</Form.Label>
							<Input
								type="tel"
								placeholder={+${countryCode} 123 456 7891}
								required
								{...attrs}
								bind:value={contact.phone}
							/>
						</Form.Control>
						<Form.FieldErrors />
					</Form.Field>

					<Form.Field {form} name="contact.relation">
						<Form.Control let:attrs>
							<Form.Label>Relation</Form.Label>
							<Select.Root
								required
								onSelectedChange={(v) => (contact.relation = v?.value)}
								selected={contact.relation}
							>
								<Select.Trigger {...attrs}>
									<Select.Value placeholder={contact.relation} />
								</Select.Trigger>
								<Select.Content class="max-h-[min(50vh,_500px)] overflow-y-scroll">
									{#each relations as relation}
										<Select.Item
											disabled={relation == relations[0]}
											value={relation}
											label={relation !== relations[0] ? relation : 'Select Relation'}
										/>
									{/each}
								</Select.Content>
							</Select.Root>
						</Form.Control>
						<Form.FieldErrors />
					</Form.Field>

					<input type="hidden" bind:value={contact.id} name="contact.id" />
					<input type="hidden" bind:value={contact.userId} name="contact.userId" />

					<div class="flex items-center justify-end mt-6">
						<Button
							variant="destructive"
							size="icon"
							on:click={() => {
								$formData.contacts = $formData.contacts.filter((c) => c !== contact);
							}}
						>
							<Trash class="h-4 w-4" />
						</Button>
					</div>
				</div>
			{/each}

			<Button variant="outline" class="mt-4" on:click={addContact}>
				<Plus class="h-6 w-6" />
				Add Contact
			</Button>
		</div>

		<div class="card mt-8 rounded-lg px-6 py-4 pb-8">
			<h2 class="text-lg font-medium">Photo</h2>

			<div class="mt-7 grid grid-cols-3 gap-x-8 gap-y-5 px-24">
				<Avatar.Root class="mt-4 h-40 w-40 bg-gray-100">
					<div class="flex items-center justify-center" class:p-10={!photoUrl}>
						{#if photoUrl}
							<Avatar.Image
								src={photoUrl}
								alt="Profile picture"
								class="h-full w-full rounded-full object-cover"
							/>
						{:else}
							<Camera class="h-20 w-20" />
						{/if}
					</div>
				</Avatar.Root>

				<div class="flex items-center justify-center">
					<Button
						variant="ghost"
						class="shodow-2xl rounded-3xl py-2 shadow hover:bg-gray-600"
						on:click={() => captureFromCamera()}>Capture from camera</Button
					>
				</div>

				<div class="flex items-center justify-center">
					<Button
						variant="ghost"
						class="shodow-2xl rounded-3xl py-2 shadow hover:bg-gray-600"
						on:click={() => imgInput.click()}>Upload a photo</Button
					>
					<input
						type="file"
						bind:this={imgInput}
						accept="image/*"
						on:change={uploadPhoto}
						class="hidden"
					/>
				</div>
			</div>
		</div>

		<div class="card mt-8 rounded-lg px-6 py-4 pb-8">
			<h2 class="text-lg font-medium">Membership Documents</h2>
			<div class="mt-4">
				<Form.Field {form} name="waiverUrl">
					<Form.Control let:attrs>
						<Form.Label>Waiver</Form.Label>
						<Textarea
							bind:value={$formData.waiverUrl}
							{...attrs}
							placeholder="Please provide a waiver"
						/>
					</Form.Control>
					<Form.FieldErrors />
				</Form.Field>
			</div>
		</div>

		<div class="card mt-8 rounded-lg px-6 py-4 pb-8">
			<h2 class="text-lg font-medium">Account Password</h2>
			{#if action === 'create'}
				<p class="text-sm text-muted-foreground italic">
					Please provide a password for the new account
				</p>
			{:else}
				<p class="text-sm text-muted-foreground italic">
					Leave the password fields empty if you do not want to change the password
				</p>
			{/if}
			<div class="mt-4 grid grid-cols-3 gap-x-8 gap-y-5">
				<Form.Field {form} name="password">
					<Form.Control let:attrs>
						<Form.Label>Password</Form.Label>
						<Input type="password" {...attrs} bind:value={$formData.password} />
					</Form.Control>
					<Form.FieldErrors />
				</Form.Field>

				<Form.Field {form} name="confirmPassword">
					<Form.Control let:attrs>
						<Form.Label>Confirm Password</Form.Label>
						<Input type="password" {...attrs} bind:value={$formData.confirmPassword} />
					</Form.Control>
					<Form.FieldErrors />
				</Form.Field>
			</div>
		</div>

		<div class="card mt-8 rounded-lg px-6 py-4 pb-8">
			<h2 class="text-lg font-medium">How did you hear about us?</h2>

			<div class="mt-7 grid grid-cols-2 gap-x-8 gap-y-5">
				<Select.Root
					required
					onSelectedChange={(v) => ($formData.source = v?.value)}
					selected={sourceOptions.find((s) => s.value === $formData.source)}
				>
					<Select.Trigger>
						<Select.Value />
					</Select.Trigger>
					<Select.Content class="max-h-[min(50vh,_500px)] overflow-y-scroll">
						{#each sourceOptions as source}
							<Select.Item value={source.value} label={source.label} />
						{/each}
					</Select.Content>
				</Select.Root>
			</div>
		</div>

		<div class="card mt-8 rounded-lg px-6 py-4 pb-8">
			<h2 class="text-lg font-medium">Membership</h2>
			<p class="text-sm text-muted-foreground italic">Please select a membership</p>
			{#each membershipPlans as plan}
				<div class="mt-4">
					<!-- svelte-ignore a11y-click-events-have-key-events -->
					<!-- svelte-ignore a11y-no-static-element-interactions -->
					<div
						class={`border rounded-lg hover:bg-green-50 hover:cursor-pointer ${$formData.memberships.includes(plan.id) ? 'bg-green-100' : ''} `}
						on:click={() => {
							handleMembershipPlans(plan.id);
						}}
					>
						<div
							class="p-2 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
						>
							<div class="w-full p-2">
								<div
									class="flex min-w-[100%] flex-row justify-between pb-2 border-b border-gray-300"
								>
									<h3 class="text-lg font-semibold text-gray-700 py-1">{plan.name}</h3>
								</div>
								<div class="grid grid-cols-4 gap-4 p-2">
									<div>
										<h6 class="font-semibold">Duration:</h6>
										<p>Ongoing</p>
									</div>
									<div>
										<h6 class="font-semibold">Access:</h6>
										<p>{plan.attendanceType}</p>
									</div>
									<div>
										<h6 class="font-semibold">Cost:</h6>
										<p>${plan.amount} month</p>
										{#if plan.signUpFee}
											<p class="text-gray-500">+${plan.signUpFee} signup fee</p>
										{/if}
									</div>
									<div>
										<h6 class="font-semibold">Programs:</h6>
										{#if plan.programs.length > 0}
											<ul>
												{#each plan.programs as program}
													<li>{program.name}</li>
												{/each}
											</ul>
										{:else}
											<p>ALL</p>
										{/if}
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			{/each}
		</div>

		<div class="ml-auto mt-4 flex w-fit items-center gap-5">
			{#if action === 'create'}
				<Form.Button variant="secondary" class="mt-4" type="reset" on:click={resetForm}
					>Reset All</Form.Button
				>
			{/if}
			{#if action === 'create'}
				<Form.Button class="mt-4" on:click={onSignUp}>
					{#if isBusy}
						<Loader />
					{:else}
						Complete Sign-up
					{/if}
				</Form.Button>
			{:else}
				<Form.Button class="mt-4" on:click={onUpdate}>
					{#if isBusy}
						<Loader />
					{:else}
						Update
					{/if}
				</Form.Button>
			{/if}
		</div>
	</form>
</Section>